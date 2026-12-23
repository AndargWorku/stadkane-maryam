import siteJson from '~~/content/site.json'

export interface SocialLink {
  id: string
  name: string
  url: string
}

export interface SiteInfo {
  phone: string
  phoneHref: string
  whatsapp: string
  email: string
  socials: SocialLink[]
  mapsUrl: string
  mapEmbedUrl: string
  youtubeChannelUrl: string
  bank: {
    bankName: string
    bankNameAm: string
    accountNumber: string
  }
}

const site = siteJson as SiteInfo

export function useSite(): SiteInfo {
  return site
}
