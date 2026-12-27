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
        // oxlint-disable-next-line typescript/no-unsafe-type-assertion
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
        // oxlint-disable-next-line typescript/no-unsafe-type-assertion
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
        // oxlint-disable-next-line typescript/no-unsafe-type-assertion
        return validate ? validate(parsed) : (parsed as TResult)
    })
}

const FORM_CONTENT_TYPE =
    /^(?:application\/x-www-form-urlencoded|multipart\/form-data|text\/plain)/iu

// Another site can post a form here without a CORS preflight, but not JSON.
export function rejectForm(event: H3Event) {
    if (FORM_CONTENT_TYPE.test(getRequestHeader(event, 'content-type') ?? '')) {
        throw createError({
            statusCode: 415,
            statusMessage: 'Unsupported Media Type',
        })
    }
}
