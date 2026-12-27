import assert from 'node:assert/strict'
import { after, before, describe, test } from 'node:test'

import { cookiesOf, startApp } from './support/server'

let app: Awaited<ReturnType<typeof startApp>>

before(async () => {
    app = await startApp()
})

after(() => app.stop())

const password = 'Passw0rd-one'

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
