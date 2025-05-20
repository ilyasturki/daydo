/* eslint-disable @typescript-eslint/no-explicit-any */
// https://gist.github.com/tkrotoff/a6baf96eb6b61b445a9142e5555511a0

import type { Primitive } from 'type-fest'

export type NullToUndefined<T> =
    T extends null ? undefined
    : // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
    T extends Primitive | Function | Date | RegExp ? T
    : T extends (infer U)[] ? NullToUndefined<U>[]
    : T extends Map<infer K, infer V> ? Map<K, NullToUndefined<V>>
    : T extends Set<infer U> ? Set<NullToUndefined<U>>
    : T extends object ? { [K in keyof T]: NullToUndefined<T[K]> }
    : unknown

function _nullToUndefined<T>(obj: T): NullToUndefined<T> {
    if (obj === null) {
        return undefined as any
    }

    if (typeof obj === 'object') {
        if (obj instanceof Map) {
            obj.forEach((value, key) => obj.set(key, _nullToUndefined(value)))
        } else {
            for (const key in obj) {
                obj[key] = _nullToUndefined(obj[key]) as any
            }
        }
    }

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
    return _nullToUndefined(structuredClone(obj))
}
