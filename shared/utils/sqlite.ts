import { Temporal } from 'temporal-polyfill'

export function currentDateStr() {
    return Temporal.Now.instant().toString()
}
