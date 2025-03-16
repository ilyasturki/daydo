export function getSingle<T>(fetched: T[]) {
    return fetched.length > 0 ? fetched[0] : undefined
}
