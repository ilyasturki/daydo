/* eslint-disable ts/no-explicit-any -- copy pasted code */
// https://gist.github.com/tkrotoff/a6baf96eb6b61b445a9142e5555511a0

import type { Primitive } from 'type-fest'

export type NullToUndefined<T> =
    T extends null ? undefined
    : T extends Primitive | (() => void) | Date | RegExp ? T
    : T extends (infer U)[] ? NullToUndefined<U>[]
    : T extends Map<infer K, infer V> ? Map<K, NullToUndefined<V>>
    : T extends Set<infer U> ? Set<NullToUndefined<U>>
    : T extends object ? { [K in keyof T]: NullToUndefined<T[K]> }
    : unknown

function internalNullToUndefined<T>(obj: T): NullToUndefined<T> {
    if (obj === null) {
        // oxlint-disable-next-line typescript/no-unsafe-type-assertion
        return undefined as any
    }

    if (typeof obj === 'object') {
        if (obj instanceof Map) {
            for (const [key, value] of obj.entries())
                obj.set(key, internalNullToUndefined(value))
        } else {
            for (const key in obj) {
                // oxlint-disable-next-line typescript/no-unsafe-type-assertion
                obj[key] = internalNullToUndefined(obj[key]) as any
            }
        }
    }

    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    return obj as any
}
/**
 * Recursively converts all null values to undefined.
 *
 * @param obj object to convert
 * @returns a copy of the object with all its null values converted to undefined
 */
export function nullToUndefined<
    T,
    // Can cause: "Type instantiation is excessively deep and possibly infinite."
    //extends Jsonifiable
>(obj: T) {
    return internalNullToUndefined(structuredClone(obj))
}
