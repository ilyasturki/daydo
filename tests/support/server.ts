import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Database } from 'bun:sqlite'

// Drives the built server (`nuxt build` first) against a stub standing in for
// both Umami and Google's OAuth endpoints.

export type Event = { name: string; data: Record<string, string> }

const root = join(import.meta.dir, '../..')

export async function startApp() {
    const dir = mkdtempSync(join(tmpdir(), 'daydo-test-'))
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
                return Response.json({
                    email,
                    email_verified: true,
                    sub: email,
                })
            }
            return new Response('not found', { status: 404 })
        },
    })

    const server = spawn(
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
            stdio: ['ignore', 'pipe', 'inherit', 'ipc'],
        },
    )
    const base = await new Promise<string>((resolve, reject) => {
        let output = ''
        server.stdout?.on('data', (chunk: Buffer) => {
            output += chunk.toString()
            const match = /Listening on (http:\/\/\S+)/.exec(output)
            if (match?.[1]) resolve(match[1].replace(/\/$/, ''))
        })
        server.on('exit', (code) => reject(new Error(`server exited ${code}`)))
    })

    async function signInWithGoogle(email: string, currentCookie = '') {
        const start = await fetch(`${base}/auth/google`, { redirect: 'manual' })
        const state = new URL(
            start.headers.get('Location') ?? '',
        ).searchParams.get('state')
        const callback = await fetch(
            `${base}/auth/google?code=${encodeURIComponent(email)}&state=${state}`,
            {
                redirect: 'manual',
                headers: { Cookie: `${currentCookie}; ${cookiesOf(start)}` },
            },
        )
        assert.equal(callback.status, 302)
        const user = new Database(databasePath)
            .query<{ id: string }, [string]>(
                'SELECT id FROM users WHERE email = ?',
            )
            .get(email)
        assert.ok(user)
        return { cookie: cookiesOf(callback), userId: user.id }
    }

    return {
        base,
        received,
        signInWithGoogle,
        async advanceClock(minutes: number) {
            const advanced = once(server, 'message')
            server.send(minutes * 60_000)
            await advanced
        },
        stop() {
            server.kill()
            void stub.stop(true)
            rmSync(dir, { recursive: true, force: true })
        },
    }
}

export function cookiesOf(response: Response): string {
    return response.headers
        .getSetCookie()
        .map((c) => c.split(';')[0] ?? '')
        .filter((c) => !c.endsWith('='))
        .join('; ')
}
