import type { Currency } from './currency'

export interface Venue {
  id: string
  slug: string
  name: string
  address: string
  city: string
  capacity: number
}

export interface Review {
  id: string
  author: string
  avatar: string
  rating: number
  text: string
  date: string
}

export interface TicketTier {
  price: number
  available: boolean
  seats?: number
}

export interface Event {
  id: string
  slug: string
  title: string
  subtitle?: string
  description: string
  longDescription?: string
  metaDescription?: string
  date: string
  time: string
  duration: string
  venueId: string
  artistIds: string[]
  artistNames?: string[]
  headlinerId: string
  image: string
  gallery?: string[]
  tickets: {
    standard: TicketTier
    premium: TicketTier
    vip: TicketTier
  }
  currency?: Currency
  ticketsLeft: number
  totalTickets: number
  rating: number
  reviewsCount: number
  reviews?: Review[]
  tags: string[]
  category: string
  ageRestriction: string
  city: string
  featured: boolean
  isMainEvent?: boolean
  isDraft?: boolean
  venueName?: string
  ticketUrl?: string
  promoCode?: string
  promoText?: string
  promoInstructionImage?: string
  ticketType?: 'yandex' | 'external'
  yandexWidgetId?: string
  inticketsUrl?: string
  intiketsSoldOut?: boolean
  soldOut?: boolean
  buyButtons?: { time: string; ticketUrl: string; soldOut?: boolean }[]
}

export interface Artist {
  id: string
  slug: string
  name: string
  role: string
  shortBio: string
  bio: string
  photo: string
  city: string
  upcomingEventIds: string[]
  totalShows: number
  rating: number
}
