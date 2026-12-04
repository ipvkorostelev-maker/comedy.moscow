import Link from 'next/link'
import { Event } from '@/lib/types'
import { cn } from '@/lib/utils'
import EventCard from '@/components/cards/EventCard'

interface EventRailProps {
  events: Event[]
  title?: string
  /** Без собственных боковых отступов — для страниц, где паддинги уже заданы контейнером */
  flush?: boolean
}

export default function EventRail({ events, title = 'Ближайшие концерты', flush = false }: EventRailProps) {
  if (events.length === 0) return null

  return (
    <section>
      <div className={cn('flex flex-wrap items-end justify-between gap-3 mb-4', !flush && 'px-6 lg:px-12')}>
        <h2 className="font-serif font-black text-cream uppercase text-xl lg:text-2xl">{title}</h2>
        <Link
          href="/events"
          className="text-sm text-muted hover:text-cream transition-colors duration-200"
        >
          Все события →
        </Link>
      </div>
      <div className={cn(!flush && 'px-6 lg:px-12')}>
        <div className="flex gap-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory scroll-pl-0 pb-2 touch-pan-xy">
          {events.map((event) => (
            <div
              key={event.id}
              className="shrink-0 snap-start w-full sm:w-[calc((100%-16px)/2)] lg:w-[calc((100%-32px)/3)] xl:w-[calc((100%-48px)/4)]"
            >
              <EventCard event={event} landscape />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
