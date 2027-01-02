import assert from 'node:assert/strict'
import { after, before, describe, test } from 'node:test'

import type { GitHubAccount } from './support/server'
import { cookiesOf, startApp } from './support/server'

let app: Awaited<ReturnType<typeof startApp>>

before(async () => {
    app = await startApp()
})

after(() => app.stop())

let lastId = 1000

function newEmail() {
    return `${crypto.randomUUID()}@example.com`
}

function githubAccount(
    primary: string,
    account: Partial<GitHubAccount> = {},
): GitHubAccount {
    lastId += 1
    return {
        id: lastId,
        email: null,
        emails: [{ email: primary, primary: true, verified: true }],
        ...account,
    }
}

async function userOf(response: Response) {
    const session = await fetch(`${app.base}/api/_auth/session`, {
        headers: { Cookie: cookiesOf(response) },
    })
    const { user } = (await session.json()) as {
        user?: { id: string; email: string }
    }
    return user && { id: user.id, email: user.email }
}

async function assertRefused(response: Response, error: string) {
    assert.match(
        response.headers.get('Location') ?? '',
        new RegExp(`[?]error=${error}$`),
    )
    assert.equal(await userOf(response), undefined)
}

describe('continue with GitHub', () => {
    test('signs up with the primary address, whatever the public one', async () => {
        const email = newEmail()
        const publicEmail = newEmail()
        const user = await userOf(
            await app.continueWithGitHub(
                githubAccount(email, {
                    email: publicEmail,
                    emails: [
                        { email: publicEmail, primary: false, verified: true },
                        { email, primary: true, verified: true },
                    ],
                }),
            ),
        )
        assert.equal(user?.email, email)
    })

    test('keeps a linked account when its GitHub addresses change', async () => {
        const account = githubAccount(newEmail())
        const user = await userOf(await app.continueWithGitHub(account))
        assert.ok(user)
        const moved = githubAccount(newEmail(), { id: account.id })
        assert.deepEqual(
            await userOf(await app.continueWithGitHub(moved)),
            user,
        )
    })

    test('links the account of any verified address, and stays on it', async () => {
        const email = newEmail()
        const { userId } = await app.signInWithGoogle(email)
        const publicEmail = newEmail()
        const account = githubAccount(publicEmail, {
            email: publicEmail,
            emails: [
                { email: publicEmail, primary: true, verified: true },
                { email, primary: false, verified: true },
            ],
        })
        for (let i = 0; i < 2; i++) {
            const user = await userOf(await app.continueWithGitHub(account))
            assert.deepEqual(user, { id: userId, email })
        }
    })

    test('never reaches an account through an unverified address', async () => {
        const email = newEmail()
        const { userId } = await app.signInWithGoogle(email)
        const unverified = { email, primary: false, verified: false }

        await assertRefused(
            await app.continueWithGitHub(
                githubAccount(email, { email, emails: [unverified] }),
            ),
            'email_unverified',
        )

        const own = newEmail()
        const user = await userOf(
            await app.continueWithGitHub(
                githubAccount(own, {
                    emails: [
                        unverified,
                        { email: own, primary: true, verified: true },
                    ],
                }),
            ),
        )
        assert.equal(user?.email, own)
        assert.notEqual(user.id, userId)
    })

    test('does not take over an account linked to another GitHub', async () => {
        const email = newEmail()
        const owner = githubAccount(email)
        const user = await userOf(await app.continueWithGitHub(owner))

        await assertRefused(
            await app.continueWithGitHub(githubAccount(email)),
            'account_linked',
        )
        assert.deepEqual(
            await userOf(await app.continueWithGitHub(owner)),
            user,
        )
    })
})

describe('continue with Google', () => {
    test('keeps a linked account when its Google address changes', async () => {
        const sub = crypto.randomUUID()
        const user = await userOf(
            await app.continueWithGoogle({
                sub,
                email: newEmail(),
                email_verified: true,
            }),
        )
        assert.ok(user)
        const renamed = await app.continueWithGoogle({
            sub,
            email: newEmail(),
            email_verified: true,
        })
        assert.deepEqual(await userOf(renamed), user)
    })

    test('links the account GitHub created with the same address', async () => {
        const email = newEmail()
        const user = await userOf(
            await app.continueWithGitHub(githubAccount(email)),
        )
        assert.ok(user)
        const { userId } = await app.signInWithGoogle(email)
        assert.equal(userId, user.id)
    })

    test('refuses an unverified address', async () => {
        const email = newEmail()
        await app.signInWithGoogle(email)
        await assertRefused(
            await app.continueWithGoogle({
                sub: crypto.randomUUID(),
                email,
                email_verified: false,
            }),
            'email_unverified',
        )
    })
})
