// Prevents dark mode flash on SSR pages.
// Without this, the server renders HTML with no data-theme attribute (localStorage is browser-only),
// so the browser paints light-mode CSS variables first. Once Vue hydrates, useColorMode() reads
// localStorage and sets data-theme="dark", causing a visible flash.
// This plugin injects an inline <script> in <head> that runs synchronously before first paint,
// reading the stored theme and setting data-theme on <html> immediately.
export default defineNuxtPlugin(() => {
    useHead({
        script: [
            {
                innerHTML: `(function(){try{var r=localStorage.getItem('vueuse-color-scheme')||'auto';var t=r;if(t==='auto')t=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';document.documentElement.setAttribute('data-theme',t);document.cookie='color-mode='+r+';path=/;max-age=31536000;samesite=lax'}catch(e){}})()`,
            },
        ],
    })
})
