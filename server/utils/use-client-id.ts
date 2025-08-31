import type { H3Event } from 'h3'
import { parse } from 'valibot'

import { ClientIdSchema } from '~~/shared/utils//valibot/valibot'

export async function useServerClientId(event: H3Event) {
    const query = await getValidatedQuery(event, (q) =>
        parse(ClientIdSchema, q),
    )
    return query.clientUUID
}
