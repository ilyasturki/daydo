// In tailwind-variants v3.2+, `cn` was repurposed as a curried helper that
// returns a function (for variant slot configs). The string-returning helper
// is now exported as `cx`. We alias it back to `cn` so template call sites
// like `:class="cn('foo', props.class)"` keep producing a string.
export { cx as cn, tv } from 'tailwind-variants/lite'

export function tw<T extends TemplateStringsArray | string>(
    tailwindClasses: T,
) {
    return tailwindClasses
}
