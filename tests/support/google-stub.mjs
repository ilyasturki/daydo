// Preloaded into the server under test (`node --import`): its calls to Google
// go to the test's stub instead, and its clock moves forward on demand.
const stub = process.env.GOOGLE_STUB_URL
const GOOGLE_HOSTS = new Set(['oauth2.googleapis.com', 'www.googleapis.com'])
const realFetch = globalThis.fetch

globalThis.fetch = (input, init) => {
    if (typeof input === 'string' || input instanceof URL) {
        const url = new URL(input)
        if (GOOGLE_HOSTS.has(url.hostname)) {
            return realFetch(new URL(url.pathname + url.search, stub), init)
        }
    }
    return realFetch(input, init)
}

const realNow = Date.now
let offset = 0
Date.now = () => realNow() + offset
process.on('message', (ms) => {
    offset += ms
    process.send('advanced')
})
