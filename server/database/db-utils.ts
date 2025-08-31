import { Temporal } from 'temporal-polyfill'

export function currentDate() {
    return Temporal.Now.instant().toString()
}
