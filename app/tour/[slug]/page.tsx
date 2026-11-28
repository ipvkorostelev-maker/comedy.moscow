import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import {
  getWomanstandupTours,
  getWomanstandupRawConcerts,
  getWomanstandupArtists,
} from '@/lib/womanstandup'
import { BASE, toSlug, pluralForm } from '@/lib/utils'
import ArtistTourClient, { type TourShow } from '@/app/artist-tour/ArtistTourClient'

export const revalidate = 300

function pluralConcerts(n: number): string {
  const forms = ['концерт', 'концерта', 'концертов']
  return `${n} ${forms[pluralForm(n)]}`
}

function pluralCities(n: number): string {
  const forms = ['город', 'города', 'городов']
  return `${n} ${forms[pluralForm(n)]}`
}

function cmEventSlug(showTitle: string, id: string, slug?: string): string {
  const base = slug || toSlug(showTitle, '')
  return base ? `${base}-${id}` : id
}

function formatDisplayDate(dateStr: string): string {
  const parts = dateStr.split('-')
  if (parts.length < 3) return dateStr
  return `${parts[2]}.${parts[1]}`
}

function isPast(dateStr: string, timeStr = '23:59'): boolean {
  if (!dateStr) return true
  const [h, m] = timeStr.split(':').map(Number)
  return (
    new Date(
      `${dateStr}T${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:00+03:00`
    ) < new Date()
  )
}

// ── Page ───────────────────────────────────────────────────────────────────────

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const [tours, allArtists, rawConcerts] = await Promise.all([
    getWomanstandupTours(),
    getWomanstandupArtists(),
    getWomanstandupRawConcerts(),
  ])
  const tour = tours.find((t) => t.slug === slug)
  // notFound() в metadata выполняется до стриминга ответа и отдаёт честный 404
  if (!tour) notFound()

  const artist = allArtists.find((a) => a.id === tour.artistId)
  const artistName = artist?.name ?? ''
  const tourTitle = tour.title || 'стендап-тур'

  const concertMap = new Map(rawConcerts.map((c) => [c.id, c]))
  const tourConcerts = (tour.concertIds ?? [])
    .map((id: string) => concertMap.get(id))
    .filter((c: any) => c && !c.isDraft && !isPast(c.date, c.time))

  const cities = [...new Set(tourConcerts.map((c: any) => c.city).filter(Boolean))]
  const citiesCount = cities.length
  const totalConcerts = tourConcerts.length

  const years = tourConcerts
    .map((c: any) => new Date(c.date).getFullYear())
    .filter(Boolean)
  const year =
    years.length > 0
      ? Math.min(...years) === Math.max(...years)
        ? `${Math.min(...years)}`
        : `${Math.min(...years)}–${Math.max(...years)}`
      : ''

  const yearSuffix = year ? `, ${year}` : ''
  const title = tourTitle.startsWith(artistName)
    ? `${tourTitle}. Билеты на стендап${yearSuffix}`
    : `${artistName} — ${tourTitle}. Билеты на стендап${yearSuffix}`

  const cityList = cities.slice(0, 4).join(', ')
  const moreText = citiesCount > 4 ? ' и других' : ''
  const hasConcerts = totalConcerts > 0
  const description = !hasConcerts
    ? `Гастрольный тур ${artistName} «${tourTitle}». Купить билеты онлайн.`
    : tourTitle.startsWith(artistName)
      ? `«${tourTitle}». ${pluralConcerts(totalConcerts)}, ${pluralCities(citiesCount)} — ${cityList}${moreText}. Купить билеты онлайн.`
      : `Гастрольный тур ${artistName} «${tourTitle}». ${pluralConcerts(totalConcerts)}, ${pluralCities(citiesCount)} — ${cityList}${moreText}. Купить билеты онлайн.`

  const ogImage = `${BASE}/tour/${slug}/opengraph-image`

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${BASE}/tour/${slug}`,
      siteName: 'Смешно',
      locale: 'ru_RU',
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    alternates: {
      canonical: `${BASE}/tour/${slug}`,
    },
  }
}

export default async function TourPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  const [tours, allArtists, rawConcerts] = await Promise.all([
    getWomanstandupTours(),
    getWomanstandupArtists(),
    getWomanstandupRawConcerts(),
  ])

  const tour = tours.find((t) => t.slug === slug)
  if (!tour) notFound()

  const artist = allArtists.find((a) => a.id === tour.artistId)

  // Map raw concerts to TourShow, preserving concertIds order then sorting by date
  const concertMap = new Map(rawConcerts.map((c) => [c.id, c]))

  const shows: TourShow[] = (tour.concertIds ?? [])
    .map((id: string) => concertMap.get(id))
    .filter((c: any) => c && !c.isDraft && !isPast(c.date, c.time))
    .sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map((c: any, i: number) => {
      const isSmeshno = Array.isArray(c.siteKeys) && c.siteKeys.includes('smeshno')

      // Link: comedy.moscow event page if smeshno, else womanstandup
      const href = isSmeshno
        ? `/events/${cmEventSlug(c.showTitle ?? '', c.id, c.slug)}`
        : (() => {
            const wsBase = c.slug || toSlug(c.showTitle ?? '')
            const wsSlug = wsBase ? `${wsBase}-${c.id}` : c.id
            return `https://womanstandup.ru/concerts/${wsSlug}`
          })()

      const posterImage = c.smeshnoSliderImage || c.imageHorizontal || c.image || c.heroImage || ''
      const assetsUrl = process.env.WOMANSTANDUP_ASSETS_URL ?? ''
      const imageUrl = posterImage.startsWith('http') ? posterImage : assetsUrl + posterImage

      return {
        id: c.id,
        city: c.city ?? '',
        venue: c.venue ?? '',
        date: formatDisplayDate(c.date ?? ''),
        year: new Date(c.date ?? "").getFullYear() || undefined,
        href,
        isPrivate: false,
        isSoldOut: false,
        // После фильтра прошедших концертов список отсортирован по дате,
        // поэтому ближайший концерт всегда первый
        isNearest: i === 0,
        posterImage: imageUrl,
      } satisfies TourShow
    })

  const assetsUrl = process.env.WOMANSTANDUP_ASSETS_URL ?? ''
  const tourPhoto = tour.photo
    ? (tour.photo.startsWith('http') ? tour.photo : assetsUrl + tour.photo)
    : undefined

  return (
    <ArtistTourClient
      artistName={artist?.name ?? 'Артист'}
      tourLabel={tour.title || 'стендап-тур'}
      artistPhoto={tourPhoto}
      shows={shows}
      showPlaque={false}
    />
  )
}
