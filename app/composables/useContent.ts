import type { Locale } from './useLocale'

import enHome from '~~/content/en/home.json'
import enAbout from '~~/content/en/about.json'
import enServices from '~~/content/en/services.json'
import enTeachings from '~~/content/en/teachings.json'
import enEvents from '~~/content/en/events.json'
import enGallery from '~~/content/en/gallery.json'
import enSermons from '~~/content/en/sermons.json'
import enVisit from '~~/content/en/visit.json'
import enContact from '~~/content/en/contact.json'

import amHome from '~~/content/am/home.json'
import amAbout from '~~/content/am/about.json'
import amServices from '~~/content/am/services.json'
import amTeachings from '~~/content/am/teachings.json'
import amEvents from '~~/content/am/events.json'
import amGallery from '~~/content/am/gallery.json'
import amSermons from '~~/content/am/sermons.json'
import amVisit from '~~/content/am/visit.json'
import amContact from '~~/content/am/contact.json'

export type PageKey =
  | 'home'
  | 'about'
  | 'services'
  | 'teachings'
  | 'events'
  | 'gallery'
  | 'sermons'
  | 'visit'
  | 'contact'

export type AnyContent = Record<string, any>

const pages: Record<Locale, Record<PageKey, AnyContent>> = {
  en: {
    home: enHome,
    about: enAbout,
    services: enServices,
    teachings: enTeachings,
    events: enEvents,
    gallery: enGallery,
    sermons: enSermons,
    visit: enVisit,
    contact: enContact,
  },
  am: {
    home: amHome,
    about: amAbout,
    services: amServices,
    teachings: amTeachings,
    events: amEvents,
    gallery: amGallery,
    sermons: amSermons,
    visit: amVisit,
    contact: amContact,
  },
}

export function pageContent(locale: Locale, page: PageKey): AnyContent {
  return pages[locale][page]
}

export function useContent<K extends PageKey>(page: K) {
  const { locale } = useLocale()
  return computed<AnyContent>(() => pageContent(locale.value, page))
}
