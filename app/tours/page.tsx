import type { Metadata } from 'next'
import Link from 'next/link'
import { getEnrichedTours } from '@/lib/womanstandup'
import { BASE } from '@/lib/utils'
import ToursCarousel from '@/components/sections/ToursCarousel'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Гастроли стендап-комиков — города и билеты',
  description: 'Гастрольные туры стендап-комиков. Выберите тур, город и концерт, чтобы купить билеты онлайн.',
  alternates: { canonical: `${BASE}/tours` },
}

export default async function ToursPage() {
  const tours = await getEnrichedTours()

  return (
    <div className="max-w-7xl mx-auto py-10">
      <h1 className="px-6 lg:px-12 mb-8 font-serif font-black text-cream text-3xl lg:text-4xl">Гастроли</h1>
      {tours.length > 0 ? (
        <ToursCarousel tours={tours} />
      ) : (
        <div className="px-6 lg:px-12 py-12 text-center">
          <p className="text-muted mb-4">Новые гастрольные туры скоро появятся.</p>
          <Link href="/events" className="inline-flex items-center min-h-[44px] text-red text-sm font-semibold hover:underline">Смотреть все концерты →</Link>
        </div>
      )}
    </div>
  )
}
