import assert from 'node:assert/strict'
import { after, before, describe, test } from 'node:test'

import { cookiesOf, startApp } from './support/server'

let app: Awaited<ReturnType<typeof startApp>>

before(async () => {
    app = await startApp()
})

after(() => app.stop())

const password = 'Passw0rd-one'
const newPassword = 'Passw0rd-two'

function newEmail() {
    return `${crypto.randomUUID()}@example.com`
}

function send(method: string, path: string, cookie: string, body?: object) {
    return fetch(`${app.base}${path}`, {
        method,
        headers: { Cookie: cookie, 'Content-Type': 'application/json' },
        body: body && JSON.stringify(body),
    })
}

async function signUp(): Promise<{ email: string; cookie: string }> {
    const email = newEmail()
    const { cookie } = await app.signInWithGoogle(email)
    const response = await send('POST', '/api/auth/set-password', cookie, {
        newPassword: password,
    })
    assert.ok(response.ok)
    return { email, cookie: cookiesOf(response) || cookie }
}

async function signIn(email: string, withPassword = password) {
    const response = await send('POST', '/api/auth/sign-in-password', '', {
        email,
        password: withPassword,
    })
    assert.ok(response.ok)
    return cookiesOf(response)
}

async function assertSignedIn(cookie: string, expected: boolean) {
    const tasks = await send('GET', '/api/tasks', cookie)
    assert.equal(tasks.status, expected ? 200 : 401)
    const session = await send('GET', '/api/_auth/session', cookie)
    const { user } = (await session.json()) as { user?: unknown }
    assert.equal(user !== undefined, expected)
}

describe('forms posted by another site', () => {
    test('cannot sign the visitor into an account', async () => {
        const { email } = await signUp()
        const response = await fetch(`${app.base}/api/auth/sign-in-password`, {
            method: 'POST',
            body: new URLSearchParams({ email, password }),
        })
        assert.equal(response.status, 415)
        assert.deepEqual(response.headers.getSetCookie(), [])
        await assertSignedIn(await signIn(email), true)
    })

    test('cannot sign the visitor out', async () => {
        for (const type of [
            'application/x-www-form-urlencoded',
            'multipart/form-data; boundary=x',
            'text/plain',
        ]) {
            const response = await fetch(`${app.base}/api/auth/sign-out`, {
                method: 'POST',
                headers: { 'Content-Type': type },
                body: 'a=b',
            })
            assert.equal(response.status, 415)
            assert.deepEqual(response.headers.getSetCookie(), [])
        }
    })
})

describe('a copied session cookie', () => {
    for (const [method, path] of [
        ['DELETE', '/api/_auth/session'],
        ['POST', '/api/auth/sign-out'],
    ] as const) {
        test(`stops working after ${method} ${path}, other sessions go on`, async () => {
            const { email, cookie: other } = await signUp()
            const cookie = await signIn(email)
            await assertSignedIn(cookie, true)

            assert.ok((await send(method, path, cookie)).ok)

            await assertSignedIn(cookie, false)
            await assertSignedIn(other, true)
            await assertSignedIn(await signIn(email), true)
        })
    }

    test('stops working after a password change, which keeps its author signed in', async () => {
        const { email, cookie: stolen } = await signUp()
        const cookie = await signIn(email)

        const response = await send('POST', '/api/auth/set-password', cookie, {
            currentPassword: password,
            newPassword,
        })
        assert.ok(response.ok)

        await assertSignedIn(stolen, false)
        await assertSignedIn(cookie, false)
        await assertSignedIn(cookiesOf(response), true)
        await assertSignedIn(await signIn(email, newPassword), true)
    })

    test('stops working once its owner signs in again in the same browser', async () => {
        const { email, cookie: stolen } = await signUp()
        const { cookie } = await app.signInWithGoogle(email, stolen)
        await assertSignedIn(stolen, false)
        await assertSignedIn(cookie, true)
    })
})

describe('a first password', () => {
    test('needs a recent sign-in, and signing in again is enough', async () => {
        const email = newEmail()
        const { cookie } = await app.signInWithGoogle(email)
        await app.advanceClock(11)

        const refused = await send('POST', '/api/auth/set-password', cookie, {
            newPassword: password,
        })
        assert.equal(refused.status, 403)
        const attempt = await send('POST', '/api/auth/sign-in-password', '', {
            email,
            password,
        })
        assert.equal(attempt.status, 400)

        const again = await app.signInWithGoogle(email, cookie)
        const accepted = await send(
            'POST',
            '/api/auth/set-password',
            again.cookie,
            { newPassword: password },
        )
        assert.ok(accepted.ok)
        await assertSignedIn(await signIn(email), true)
    })

    test('changing an existing one only needs the current one', async () => {
        const { cookie } = await signUp()
        await app.advanceClock(11)
        const response = await send('POST', '/api/auth/set-password', cookie, {
            currentPassword: password,
            newPassword,
        })
        assert.ok(response.ok)
    })
})

describe('the live task stream', () => {
    async function openStream(cookie: string) {
        const response = await fetch(
            `${app.base}/api/tasks/stream?clientUUID=${crypto.randomUUID()}`,
            { headers: { Cookie: cookie } },
        )
        assert.ok(response.ok)
        const reader = response.body!.getReader()
        const decoder = new TextDecoder()
        await reader.read()
        return {
            next: async () => decoder.decode((await reader.read()).value),
            async assertClosed() {
                const { done } = await Promise.race([
                    reader.read(),
                    Bun.sleep(3000).then(() => ({ done: false })),
                ])
                assert.equal(done, true, 'the stream is still open')
            },
        }
    }

    async function addTask(cookie: string) {
        const id = crypto.randomUUID()
        const response = await send(
            'POST',
            `/api/tasks?clientUUID=${crypto.randomUUID()}`,
            cookie,
            { id, sortKey: 'a0', date: '2026-12-04', status: 'pending' },
        )
        assert.ok(response.ok)
        return id
    }

    test('closes when its session signs out, not when another one does', async () => {
        const { email, cookie } = await signUp()
        const other = await signIn(email)
        const stream = await openStream(cookie)
        const otherStream = await openStream(other)

        await send('DELETE', '/api/_auth/session', cookie)

        await stream.assertClosed()
        const id = await addTask(other)
        assert.match(await otherStream.next(), new RegExp(id))
    })

    test('closes when the password changes elsewhere', async () => {
        const { email, cookie } = await signUp()
        const stream = await openStream(cookie)
        await send('POST', '/api/auth/set-password', await signIn(email), {
            currentPassword: password,
            newPassword,
        })
        await stream.assertClosed()
    })

    test('closes when the account is removed from another session', async () => {
        const { email, cookie } = await signUp()
        const stream = await openStream(cookie)
        await send('DELETE', '/api/users', await signIn(email))
        await stream.assertClosed()
    })
})
