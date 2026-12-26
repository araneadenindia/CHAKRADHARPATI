export interface HeroContent {
  eyebrow: string
  name: string
  titlesLine: string
  intro: string
  philosophy: string
  portraitImage: string
  portraitAlt: string
  primaryCtaLabel: string
  secondaryCtaLabel: string
}

export interface AffiliationRole {
  id: string
  role: string
  organization: string
}

export interface AboutContent {
  sectionLabel: string
  headline: string
  paragraphs: string[]
  expertiseTitle: string
  expertise: string[]
  philosophyStatement: string
  philosophyDetail: string
  brandPhilosophyLabel: string
  brandPhilosophyQuote: string
  rolesTitle: string
  roles: AffiliationRole[]
}

export interface AwardItem {
  id: string
  order: number
  title: string
  caption: string
  presenter?: string
  venue?: string
  image: string
  alt: string
  isLowResOriginal?: boolean
}

export type VentureStatus = 'published' | 'placeholder' | 'draft'

export interface VentureCard {
  id: string
  slug: string
  route: string
  name: string
  role: string
  summary: string
  logo?: string
  logoBg?: 'white' | 'dark' | 'framed'
  logoAlt?: string
  badge?: string
  status: VentureStatus
  visibility: boolean
  ctaLabel: string
  externalUrl?: string
  externalLabel?: string
}

export interface NineSfsDomainItem {
  number: string
  title: string
  unclear?: boolean
}

export interface NineSfsCategory {
  id: string
  code: string
  title: string
  audience: string
  accent: string
  softBg: string
  items: NineSfsDomainItem[]
}

export interface NineSfsStep {
  step: string
  name: string
  description: string
  accent: string
}

export interface NineSfsOffering {
  id: string
  title: string
  description: string
}

export interface NineSfsContent {
  brandName: string
  alternateName: string
  role: string
  philosophy: string
  tagline: string
  positioning: string
  platformBanner: string
  missionLine: string
  closingLine: string
  instagramUrl: string
  instagramHandle: string
  logo: string
  infographicImage: string
  categories: NineSfsCategory[]
  steps: NineSfsStep[]
  offerings: NineSfsOffering[]
}

export interface ChakriTalksMediaItem {
  id: string
  title: string
  url: string
  notes: string
  published: boolean
}

export interface ChakriTalksContent {
  brandName: string
  rolePlaceholder: string
  descriptionPlaceholder: string
  missionPlaceholder: string
  contentPillarsPlaceholder: string
  instagramUrl: string
  instagramHandle: string
  logo: string
  mediaItems: ChakriTalksMediaItem[]
}

export interface CheckmateOpsContent {
  brandName: string
  isPublished: boolean
  role: string
  foundingDate: string
  description: string
  services: string
  logoUrl: string
  mediaNotes: string
  websiteUrl: string
  socialUrl: string
}

export interface SchoolContent {
  name: string
  role: string
  establishedText: string
  logo: string
  summary: string
  websiteUrl: string
  socialUrl: string
}

export interface ContactContent {
  primaryPhone: string
  alternatePhone: string
  email: string
  address: string
  locationIdentity: string
  cardImage: string
  cardAlt: string
  cardCaption: string
}

export interface SocialLinkItem {
  id: string
  label: string
  handle: string
  url: string
  confirmed: boolean
}

export interface PortfolioContent {
  version: string
  hero: HeroContent
  about: AboutContent
  awards: AwardItem[]
  ventures: VentureCard[]
  nineSfs: NineSfsContent
  chakriTalks: ChakriTalksContent
  checkmateOps: CheckmateOpsContent
  school: SchoolContent
  contact: ContactContent
  socials: SocialLinkItem[]
}

