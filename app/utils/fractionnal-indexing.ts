export function fractionalIndexSort(a: string, b: string): 1 | -1 | 0 {
    return (
        a < b ? -1
        : a > b ? 1
        : 0
    )
}
