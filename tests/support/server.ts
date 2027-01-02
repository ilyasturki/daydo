import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Database } from 'bun:sqlite'

// Drives the built server (`nuxt build` first) against a stub standing in for
// Umami, and Google's and GitHub's OAuth endpoints.

export type Event = { name: string; data: Record<string, string> }

export interface GoogleAccount {
    sub: string
    email: string
    email_verified: boolean
}

export interface GitHubAccount {
    id: number
    email: string | null
    emails: { email: string; primary: boolean; verified: boolean }[]
}

const root = join(import.meta.dir, '../..')

export async function startApp() {
    const dir = mkdtempSync(join(tmpdir(), 'daydo-test-'))
    const databasePath = join(dir, 'db.sqlite3')
    const received: {
        body: { type: string; payload: Event }
        userAgent: string | null
    }[] = []

    // The OAuth code names the account, and comes back as its access token.
    const googleAccounts = new Map<string, GoogleAccount>()
    const githubAccounts = new Map<string, GitHubAccount>()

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
            if (
                pathname === '/token'
                || pathname === '/login/oauth/access_token'
            ) {
                const form = new URLSearchParams(await request.text())
                return Response.json({ access_token: form.get('code') })
            }
            if (pathname === '/oauth2/v3/userinfo') {
                return Response.json(googleAccounts.get(tokenOf(request)))
            }
            if (pathname === '/user') {
                const { id, email } = githubAccounts.get(tokenOf(request))!
                return Response.json({ id, email })
            }
            if (pathname === '/user/emails') {
                return Response.json(
                    githubAccounts.get(tokenOf(request))!.emails,
                )
            }
            return new Response('not found', { status: 404 })
        },
    })

    const server = spawn(
        'node',
        [
            '--import',
            join(root, 'tests/support/oauth-stub.mjs'),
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
                NUXT_OAUTH_GITHUB_CLIENT_ID: 'test',
                NUXT_OAUTH_GITHUB_CLIENT_SECRET: 'test',
                NUXT_UMAMI_API_URL: stub.url.href,
                OAUTH_STUB_URL: stub.url.href,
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

    async function authorize(provider: string, code: string, cookie = '') {
        const start = await fetch(`${base}/auth/${provider}`, {
            redirect: 'manual',
        })
        const state = new URL(
            start.headers.get('Location') ?? '',
        ).searchParams.get('state')
        const callback = await fetch(
            `${base}/auth/${provider}?code=${code}&state=${state}`,
            {
                redirect: 'manual',
                headers: { Cookie: `${cookie}; ${cookiesOf(start)}` },
            },
        )
        assert.equal(callback.status, 302)
        return callback
    }

    function continueWithGoogle(account: GoogleAccount, cookie = '') {
        const code = crypto.randomUUID()
        googleAccounts.set(code, account)
        return authorize('google', code, cookie)
    }

    function continueWithGitHub(account: GitHubAccount) {
        const code = crypto.randomUUID()
        githubAccounts.set(code, account)
        return authorize('github', code)
    }

    async function signInWithGoogle(email: string, currentCookie = '') {
        const callback = await continueWithGoogle(
            { sub: email, email, email_verified: true },
            currentCookie,
        )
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
        continueWithGoogle,
        continueWithGitHub,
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

function tokenOf(request: Request): string {
    const [, token = ''] = (request.headers.get('Authorization') ?? '').split(
        ' ',
    )
    return token
}

export function cookiesOf(response: Response): string {
    return response.headers
        .getSetCookie()
        .map((c) => c.split(';')[0] ?? '')
        .filter((c) => !c.endsWith('='))
        .join('; ')
}
