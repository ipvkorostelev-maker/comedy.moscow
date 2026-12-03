'use client'

import { useState, useEffect, useRef, useId } from 'react'
import Image from 'next/image'
import { galleryRows } from '@/lib/galleryLayout'

interface GalleryLightboxProps {
  images: string[]
  title: string
}

export default function GalleryLightbox({ images, title }: GalleryLightboxProps) {
  const photos = images.filter(src => typeof src === 'string' && src.trim()).slice(0, 6)
  const [selected, setSelected] = useState<number | null>(null)
  const [dimensions, setDimensions] = useState<Record<string, number>>({})
  const [width, setWidth] = useState(1000)
  const [inView, setInView] = useState(false)
  const gallery = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const isOpen = selected !== null
  const ratios = photos.map(src => dimensions[src] || 4 / 3)
  const rows = galleryRows(ratios, width)

  useEffect(() => {
    const element = gallery.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width > 0) setWidth(entry.contentRect.width)
    })
    observer.observe(element)
    // Load the whole small set together as it approaches the viewport, so row
    // balancing does not depend on photos still waiting below the fold.
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        visibility.disconnect()
      }
    }, { rootMargin: '300px' })
    visibility.observe(element)
    return () => { observer.disconnect(); visibility.disconnect() }
  }, [photos.length])

  useEffect(() => {
    if (!isOpen) return
    const element = dialog.current
    if (!element) return
    element.showModal()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      element.close()
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  function move(step: number) {
    setSelected(index => index === null ? null : (index + step + photos.length) % photos.length)
  }

  if (!photos.length) return null

  return (
    <>
      <div ref={gallery} className="flex flex-col gap-1 overflow-hidden rounded-xl" data-event-gallery>
        {rows.map((row, rowIndex) => <div key={rowIndex} className="flex gap-1" data-gallery-row>
          {row.map(i => <button
            key={`${photos[i]}-${i}`}
            type="button"
            className="relative min-w-0 overflow-hidden border-0 bg-transparent p-0 shadow-none group cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
            style={{
              flex: `${ratios[i]} 1 0%`,
              aspectRatio: ratios[i],
              // Keep a lone portrait compact rather than stretching it to page width.
              maxWidth: photos.length === 1 ? `${520 * ratios[i]}px` : undefined,
            }}
            onClick={() => setSelected(i)}
            aria-label={`Открыть фото ${i + 1} из ${photos.length}`}
            aria-haspopup="dialog"
          >
            <Image
              src={photos[i]}
              alt={`${title} — фото ${i + 1}`}
              fill
              loading={inView ? 'eager' : 'lazy'}
              className="border-0 object-contain transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.03]"
              sizes={photos.length === 1 ? '(max-width: 1200px) 100vw, 1200px' : '(max-width: 640px) 100vw, (max-width: 1200px) 50vw, 600px'}
              onLoad={event => {
                const image = event.currentTarget
                if (!image.naturalWidth || !image.naturalHeight) return
                const ratio = image.naturalWidth / image.naturalHeight
                setDimensions(previous => previous[photos[i]] === ratio ? previous : { ...previous, [photos[i]]: ratio })
              }}
            />
          </button>)}
        </div>)}
      </div>

      {selected !== null && (
        <dialog
          ref={dialog}
          aria-labelledby={titleId}
          className="fixed inset-0 m-auto h-[100dvh] max-h-none w-screen max-w-none border-0 bg-bg/95 p-0 text-cream backdrop:bg-black/80"
          onClose={() => setSelected(null)}
          onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}
          onKeyDown={event => {
            if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1) }
            if (event.key === 'ArrowRight') { event.preventDefault(); move(1) }
          }}
        >
          <h2 id={titleId} className="sr-only">{title} — фотогалерея</h2>
          <button
            type="button"
            autoFocus
            className="absolute top-4 right-4 z-10 min-h-11 rounded-lg border border-border bg-surface px-4 text-sm text-cream"
            onClick={() => dialog.current?.close()}
            aria-label="Закрыть галерею"
          >Закрыть ✕</button>
          <div className="pointer-events-none absolute inset-x-2 top-20 bottom-20 sm:inset-x-16">
            <Image src={photos[selected]} alt={`${title} — фото ${selected + 1}`} fill className="object-contain" sizes="100vw" priority />
          </div>
          {photos.length > 1 && <>
            <button type="button" className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-cream" onClick={() => move(-1)} aria-label="Предыдущее фото">←</button>
            <button type="button" className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-cream" onClick={() => move(1)} aria-label="Следующее фото">→</button>
          </>}
          <p className="pointer-events-none absolute bottom-6 left-0 right-0 text-center text-sm text-cream/70" role="status" aria-live="polite">{selected + 1} / {photos.length}</p>
        </dialog>
      )}
    </>
  )
}
