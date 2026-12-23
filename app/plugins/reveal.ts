import type { Directive } from 'vue'

const observers = new WeakMap<HTMLElement, IntersectionObserver>()

type RevealBinding = { value?: number | { delay?: number } }

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', {
    getSSRProps() {
      return {}
    },
    mounted(el: HTMLElement, binding: RevealBinding) {
      const delay =
        typeof binding.value === 'number'
          ? binding.value
          : binding.value && typeof binding.value.delay === 'number'
            ? binding.value.delay
            : 0
      if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`)

      const reduceMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (reduceMotion || typeof IntersectionObserver === 'undefined') {
        el.classList.add('reveal', 'is-visible')
        return
      }

      el.classList.add('reveal')

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible')
              observer.unobserve(entry.target)
            }
          }
        },
        { threshold: 0.08, rootMargin: '0px 0px -32px 0px' },
      )
      observer.observe(el)
      observers.set(el, observer)
    },
    unmounted(el: HTMLElement) {
      observers.get(el)?.disconnect()
      observers.delete(el)
    },
  } satisfies Directive)
})
