import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import { isTrackedHostname, scrubUmamiPayload } from './umami'

describe('isTrackedHostname', () => {
    test('loads the tracker on the real hostnames only', () => {
        assert.equal(isTrackedHostname('daydo.t2d.studio'), true)
        assert.equal(isTrackedHostname('daydo.io'), true)
        for (const hostname of [
            'localhost',
            '127.0.0.1',
            'daydo.t2d.studio.example.com',
            'staging.daydo.t2d.studio',
        ]) {
            assert.equal(isTrackedHostname(hostname), false, hostname)
        }
    })
})

describe('scrubUmamiPayload', () => {
    test('strips the OAuth code and state, keeps the rest of the query', () => {
        assert.deepEqual(
            scrubUmamiPayload({
                url: 'https://daydo.t2d.studio/auth/google?code=s3cr3t&state=xyz&utm_source=mail',
                referrer: '/auth/github?code=s3cr3t&state=xyz',
            }),
            {
                url: 'https://daydo.t2d.studio/auth/google?utm_source=mail',
                referrer: '/auth/github',
            },
        )
    })

    test('leaves an ordinary hit untouched', () => {
        const payload = {
            url: 'https://daydo.t2d.studio/tasks/2026-12-04?utm_source=google',
            referrer: 'https://www.google.com/',
            title: 'Tasks',
        }
        assert.deepEqual(scrubUmamiPayload(payload), payload)
    })
})
