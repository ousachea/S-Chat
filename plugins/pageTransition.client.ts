/**
 * Overlaps the old and new page while moving between them.
 * Nuxt's own viewTransition option freezes the page for four seconds when a second move starts during the first.
 */
export default defineNuxtPlugin((nuxtApp) => {
  if (!document.startViewTransition) return
  let finish = () => {}
  let browserAnimates = false
  // Set when the browser already animated the move, such as a swipe back on an iPhone.
  window.addEventListener('popstate', (event) => { browserAnimates = event.hasUAVisualTransition })

  useRouter().beforeResolve((to, from) => {
    const skip = browserAnimates || matchMedia('(prefers-reduced-motion: reduce)').matches
    browserAnimates = false
    const samePage = to.path === from.path || (to.meta.key !== undefined && to.meta.key === from.meta.key)
    if (skip || samePage || !from.matched.length) return
    finish()
    return new Promise<void>((changeRoute) => {
      const transition = document.startViewTransition(() => {
        changeRoute()
        return new Promise<void>((resolve) => {
          finish = resolve
          setTimeout(resolve, 1000)
        })
      })
      // Rejects when another move cuts this one short, which is fine.
      transition.ready.catch(() => {})
    })
  })
  nuxtApp.hook('page:finish', () => finish())
})
