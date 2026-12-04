'use client'

import { useState, type CSSProperties } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { Event } from '@/lib/types'
import { eventTimes, formatDateShort, formatPrice, minEventPrice } from '@/lib/utils'
import { samplePosterColor } from '@/lib/posterColor'

interface EventCardProps {
  event: Event
  landscape?: boolean
  priority?: boolean
  featured?: boolean
}

export default function EventCard({ event, priority = false }: EventCardProps) {
  const [failedImage, setFailedImage] = useState('')
  const [tone, setTone] = useState({ image: '', color: '36 39 38' })
  const color = tone.image === event.image ? tone.color : '36 39 38'
  const price = minEventPrice(event)

  return (
    <Link href={`/events/${event.slug}`} aria-label={event.title} className="event-poster group" style={{ '--poster-color': color } as CSSProperties}>
      <div className="event-poster__image">
        {event.image && failedImage !== event.image && <Image
          src={event.image}
          alt={event.title}
          fill
          priority={priority}
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-300 motion-safe:group-hover:scale-[1.025]"
          onError={() => setFailedImage(event.image)}
          onLoad={e => {
            try { setTone({ image: event.image, color: samplePosterColor(e.currentTarget) }) }
            catch { /* Cross-origin images keep a readable neutral fallback. */ }
          }}
        />}
      </div>
      {event.ageRestriction && <span className="event-poster__age">{event.ageRestriction}</span>}
      <div className="event-poster__info">
        <div className="event-poster__date">
          <time dateTime={event.date}>{formatDateShort(event.date)}</time>
          <span>{eventTimes(event).join(' / ')}</span>
        </div>
        <h3 className="event-poster__title">{event.title}</h3>
        {(event.venueName || event.city) && <p className="event-poster__venue">{[event.venueName, event.city].filter(Boolean).join(' · ')}</p>}
        <div className="event-poster__footer">
          {price > 0 && <span className="event-poster__price">от {formatPrice(price, event.currency)}</span>}
          <span className="event-poster__cta">Билеты <span aria-hidden="true">↗</span></span>
        </div>
      </div>
    </Link>
  )
}
