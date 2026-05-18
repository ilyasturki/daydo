import type { H3Event } from 'h3'
import type { GenericSchema, InferOutput } from 'valibot'

import { parse } from 'valibot'

export function parseBody<
    TSchema extends GenericSchema,
    TResult = InferOutput<TSchema>,
>(
    event: H3Event,
    schema: TSchema,
    validate?: (data: InferOutput<TSchema>) => TResult,
): Promise<TResult> {
    return readValidatedBody(event, (data) => {
        const parsed = parse(schema, data)
        return validate ? validate(parsed) : (parsed as TResult)
    })
}

export function parseParams<
    TSchema extends GenericSchema,
    TResult = InferOutput<TSchema>,
>(
    event: H3Event,
    schema: TSchema,
    validate?: (data: InferOutput<TSchema>) => TResult,
): Promise<TResult> {
    return getValidatedRouterParams(event, (params) => {
        const parsed = parse(schema, params)
        return validate ? validate(parsed) : (parsed as TResult)
    })
}

export function parseQuery<
    TSchema extends GenericSchema,
    TResult = InferOutput<TSchema>,
>(
    event: H3Event,
    schema: TSchema,
    validate?: (data: InferOutput<TSchema>) => TResult,
): Promise<TResult> {
    return getValidatedQuery(event, (query) => {
        const parsed = parse(schema, query)
        return validate ? validate(parsed) : (parsed as TResult)
    })
}
