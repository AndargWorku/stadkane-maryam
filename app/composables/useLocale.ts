import enUi from '~~/content/en/ui.json'
import amUi from '~~/content/am/ui.json'

export type Locale = 'en' | 'am'

const uiByLocale = { en: enUi, am: amUi }

export function useLocale() {
  const locale = useCookie<Locale>('tm-locale', {
    default: () => 'en',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
    path: '/',
  })

  const current = computed<Locale>(() => (locale.value === 'am' ? 'am' : 'en'))

  const ui = computed(() => uiByLocale[current.value] as typeof enUi)

  function t(path: string): string {
    const parts = path.split('.')
    let node: unknown = uiByLocale[current.value]
    for (const part of parts) {
      if (node && typeof node === 'object' && part in (node as Record<string, unknown>)) {
        node = (node as Record<string, unknown>)[part]
      } else {
        return path
      }
    }
    return typeof node === 'string' ? node : path
  }

  function setLocale(next: Locale) {
    locale.value = next === 'am' ? 'am' : 'en'
  }

  function toggleLocale() {
    setLocale(current.value === 'am' ? 'en' : 'am')
  }

  function formatDate(iso: string): string {
    if (!iso) return ''
    try {
      const date = new Date(`${iso}T12:00:00`)
      const tag = current.value === 'am' ? 'am-ET-u-ca-gregory' : 'en-GB'
      return new Intl.DateTimeFormat(tag, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(date)
    } catch {
      return iso
    }
  }

  const htmlLang = computed(() => (current.value === 'am' ? 'am' : 'en'))

  return { locale: current, ui, t, setLocale, toggleLocale, formatDate, htmlLang }
}
