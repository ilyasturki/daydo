import assert from 'node:assert/strict'
import { after, before, describe, test } from 'node:test'

import type { Event } from './support/server'
import { startApp } from './support/server'

let app: Awaited<ReturnType<typeof startApp>>

before(async () => {
    app = await startApp()
})

after(() => app.stop())

function api(cookie: string) {
    const clientUUID = crypto.randomUUID()
    return async (method: string, path: string, body: object) => {
        const response = await fetch(
            `${app.base}${path}?clientUUID=${clientUUID}`,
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
    return app.received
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
        const { userId } = await app.signInWithGoogle(email)
        await untilEvent(userId, 'signup')

        const signup = app.received.find(
            ({ body }) => body.payload.data.accountId === userId,
        )
        assert.match(signup?.userAgent ?? '', /^Mozilla\/5\.0 /)
        assert.deepEqual(signup?.body, {
            type: 'event',
            payload: {
                website: 'df106976-04d6-4dd4-8169-3d8c2e468142',
                hostname: 'daydo.t2d.studio',
                url: '/app',
                name: 'signup',
                data: { method: 'google', accountId: userId },
            },
        })
        assert.doesNotMatch(JSON.stringify(signup?.body), new RegExp(email))

        const send = api((await app.signInWithGoogle(email)).cookie)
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
        const { cookie, userId } = await app.signInWithGoogle(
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
        const { cookie, userId } = await app.signInWithGoogle(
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
