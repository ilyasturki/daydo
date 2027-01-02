import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import { UMAMI_WEBSITE_ID } from '../../shared/utils/umami'
import { track } from './track'

const nitro = globalThis as Record<string, unknown>

type Sent = { url: string; headers: Record<string, string>; body: unknown }

function withUmami(umamiApiUrl: string, run: (sent: Sent[]) => void) {
    const sent: Sent[] = []
    const saved = { config: nitro.useRuntimeConfig, fetch: globalThis.fetch }
    nitro.useRuntimeConfig = () => ({ umamiApiUrl })
    globalThis.fetch = (async (
        url: string,
        init: { headers: Record<string, string>; body: string },
    ) => {
        sent.push({ url, headers: init.headers, body: JSON.parse(init.body) })
        return new Response('{}')
    }) as typeof fetch
    try {
        run(sent)
    } finally {
        nitro.useRuntimeConfig = saved.config
        globalThis.fetch = saved.fetch
    }
}

describe('track', () => {
    test('sends nothing while Umami is unset', () => {
        withUmami('', (sent) => {
            track('task_completed', 'u1')
            assert.deepEqual(sent, [])
        })
    })

    test('posts one named event carrying the account id as data, no identity', () => {
        withUmami('http://127.0.0.1:4006/', (sent) => {
            track('task_completed', 'u1')
            const [only, ...rest] = sent
            assert.ok(only)
            assert.deepEqual(rest, [])
            const { url, headers, body } = only
            assert.equal(url, 'http://127.0.0.1:4006/api/send')
            assert.match(headers['User-Agent'] ?? '', /^Mozilla\/5\.0 /)
            assert.deepEqual(body, {
                type: 'event',
                payload: {
                    website: UMAMI_WEBSITE_ID,
                    hostname: 'daydo.t2d.studio',
                    url: '/app',
                    name: 'task_completed',
                    data: { accountId: 'u1' },
                },
            })
        })
    })

    test('extra data rides next to the account id, which it cannot replace', () => {
        withUmami('http://127.0.0.1:4006', (sent) => {
            track('signup', 'u1', { method: 'google', accountId: 'forged' })
            const body = sent[0]?.body as { payload: { data: unknown } }
            assert.deepEqual(body.payload.data, {
                method: 'google',
                accountId: 'u1',
            })
        })
    })
})
