import type { ChildProcess } from 'node:child_process'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, before, describe, test } from 'node:test'
import { Database } from 'bun:sqlite'

// Drives the built server (`nuxt build` first) against a stub standing in for
// both Umami and Google's OAuth endpoints.

type Event = { name: string; data: Record<string, string> }

const root = join(import.meta.dir, '..')
const dir = mkdtempSync(join(tmpdir(), 'daydo-events-'))
const databasePath = join(dir, 'db.sqlite3')
const received: {
    body: { type: string; payload: Event }
    userAgent: string | null
}[] = []

const stub = Bun.serve({
    port: 0,
    async fetch(request) {
        const { pathname } = new URL(request.url)
        if (pathname === '/api/send') {
            received.push({
                body: await request.json(),
                userAgent: request.headers.get('User-Agent'),
            })
            return Response.json({})
        }
        // Google: the code is the email, handed back as the access token.
        if (pathname === '/token') {
            const form = new URLSearchParams(await request.text())
            return Response.json({ access_token: form.get('code') })
        }
        if (pathname === '/oauth2/v3/userinfo') {
            const email = request.headers
                .get('Authorization')
                ?.replace('Bearer ', '')
            return Response.json({ email, email_verified: true, sub: email })
        }
        return new Response('not found', { status: 404 })
    },
})

let server: ChildProcess
let base: string

before(async () => {
    server = spawn(
        'node',
        [
            '--import',
            join(root, 'tests/support/google-stub.mjs'),
            join(root, '.output/server/index.mjs'),
        ],
        {
            env: {
                PATH: process.env.PATH,
                NODE_ENV: 'production',
                NITRO_HOST: '127.0.0.1',
                NITRO_PORT: '0',
                NUXT_DATABASE_URL: databasePath,
                NUXT_DATABASE_MIGRATIONS_DIR: join(
                    root,
                    'server/database/migrations',
                ),
                NUXT_APP_SECRET: crypto.randomUUID() + crypto.randomUUID(),
                NUXT_OAUTH_GOOGLE_CLIENT_ID: 'test',
                NUXT_OAUTH_GOOGLE_CLIENT_SECRET: 'test',
                NUXT_UMAMI_API_URL: stub.url.href,
                GOOGLE_STUB_URL: stub.url.href,
            },
            stdio: ['ignore', 'pipe', 'inherit'],
        },
    )
    base = await new Promise((resolve, reject) => {
        let output = ''
        server.stdout?.on('data', (chunk: Buffer) => {
            output += chunk.toString()
            const match = /Listening on (http:\/\/\S+)/.exec(output)
            if (match?.[1]) resolve(match[1].replace(/\/$/, ''))
        })
        server.on('exit', (code) => reject(new Error(`server exited ${code}`)))
    })
})

after(() => {
    server.kill()
    void stub.stop(true)
    rmSync(dir, { recursive: true, force: true })
})

function cookiesOf(response: Response): string {
    return response.headers
        .getSetCookie()
        .map((c) => c.split(';')[0])
        .join('; ')
}

async function signUpWithGoogle(email: string) {
    const start = await fetch(`${base}/auth/google`, { redirect: 'manual' })
    const state = new URL(start.headers.get('Location') ?? '').searchParams.get(
        'state',
    )
    const callback = await fetch(
        `${base}/auth/google?code=${encodeURIComponent(email)}&state=${state}`,
        { redirect: 'manual', headers: { Cookie: cookiesOf(start) } },
    )
    assert.equal(callback.status, 302)
    const user = new Database(databasePath)
        .query<{ id: string }, [string]>('SELECT id FROM users WHERE email = ?')
        .get(email)
    assert.ok(user)
    return { cookie: cookiesOf(callback), userId: user.id }
}

function api(cookie: string) {
    const clientUUID = crypto.randomUUID()
    return async (method: string, path: string, body: object) => {
        const response = await fetch(
            `${base}${path}?clientUUID=${clientUUID}`,
            {
                method,
                headers: { Cookie: cookie, 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            },
        )
        assert.equal(response.status, 200, await response.clone().text())
    }
}

function eventsOf(userId: string): Event[] {
    return received
        .map(({ body }) => body.payload)
        .filter(({ data }) => data.accountId === userId)
        .map(({ name, data }) => ({ name, data }))
}

async function untilEvent(userId: string, name: string): Promise<void> {
    const deadline = Date.now() + 5000
    while (!eventsOf(userId).some((e) => e.name === name)) {
        if (Date.now() > deadline) throw new Error(`no ${name} event`)
        await Bun.sleep(10)
    }
}

function newTask() {
    return {
        id: crypto.randomUUID(),
        sortKey: 'a0',
        date: '2026-12-04',
        status: 'pending',
    }
}

describe('product events', () => {
    test('a Google sign-up sends one signup event with its method, a return visit none', async () => {
        const email = `${crypto.randomUUID()}@example.com`
        const { userId } = await signUpWithGoogle(email)
        await untilEvent(userId, 'signup')

        const signup = received.find(
            ({ body }) => body.payload.data.accountId === userId,
        )
        assert.match(signup?.userAgent ?? '', /^Mozilla\/5\.0 /)
        assert.deepEqual(signup?.body, {
            type: 'event',
            payload: {
                website: 'df106976-04d6-4dd4-8169-3d8c2e468142',
                hostname: 'daydo.io',
                url: '/app',
                name: 'signup',
                data: { method: 'google', accountId: userId },
            },
        })
        assert.doesNotMatch(JSON.stringify(signup?.body), new RegExp(email))

        const send = api((await signUpWithGoogle(email)).cookie)
        const task = newTask()
        await send('POST', '/api/tasks', task)
        await send('PATCH', `/api/tasks/${task.id}`, { title: 'sentinel' })
        await untilEvent(userId, 'task_created')
        assert.equal(
            eventsOf(userId).filter((e) => e.name === 'signup').length,
            1,
        )
    })

    test('a task counts as created once, when its blank row first gets a title typed key by key', async () => {
        const { cookie, userId } = await signUpWithGoogle(
            `${crypto.randomUUID()}@example.com`,
        )
        const send = api(cookie)
        const task = newTask()

        await send('POST', '/api/tasks', task)
        await Promise.all(
            ['B', 'Bu', 'Buy'].map((title) =>
                send('PATCH', `/api/tasks/${task.id}`, { title }),
            ),
        )
        await send('PATCH', `/api/tasks/${task.id}`, { title: 'Buy bread' })
        await untilEvent(userId, 'task_created')

        const sentinel = newTask()
        await send('POST', '/api/tasks', sentinel)
        await send('PATCH', `/api/tasks/${sentinel.id}`, {
            status: 'completed',
        })
        await untilEvent(userId, 'task_completed')

        assert.deepEqual(
            eventsOf(userId).filter((e) => e.name === 'task_created'),
            [{ name: 'task_created', data: { accountId: userId } }],
        )
    })

    test('completing a task counts once, re-sending the completed status does not', async () => {
        const { cookie, userId } = await signUpWithGoogle(
            `${crypto.randomUUID()}@example.com`,
        )
        const send = api(cookie)
        const task = newTask()

        await send('POST', '/api/tasks', task)
        await Promise.all(
            ['a1', 'a2'].map((sortKey) =>
                send('PATCH', `/api/tasks/${task.id}`, {
                    status: 'completed',
                    sortKey,
                }),
            ),
        )
        await send('PATCH', `/api/tasks/${task.id}`, { status: 'completed' })
        await untilEvent(userId, 'task_completed')

        await send('PATCH', `/api/tasks/${task.id}`, { title: 'sentinel' })
        await untilEvent(userId, 'task_created')

        assert.deepEqual(
            eventsOf(userId).filter((e) => e.name === 'task_completed'),
            [{ name: 'task_completed', data: { accountId: userId } }],
        )
    })
})
