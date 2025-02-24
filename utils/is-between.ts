export function isBetween(
    value: number,
    min: number,
    max: number,
    inclusive: boolean = true,
): boolean {
    // swap if min > max
    if (min > max) {
        console.error('isBetween min > max', min, max)
        ;[min, max] = [max, min]
    }

    return inclusive ? value >= min && value <= max : value > min && value < max
}
