'use client'

import { Fragment, useRef, useEffect, useMemo, useState } from 'react'

const DAY_SHORT = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']
const MONTH_NAMES = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь']

interface Day {
  date: string   // YYYY-MM-DD
  d: number
  label: string  // «Сегодня» / «Завтра» / день недели
}

function buildDays(): Day[] {
  const days: Day[] = []
  const moscowDay = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Moscow', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
  const today = new Date(`${moscowDay}T00:00:00Z`)

  // Start today in Moscow, show 120 days
  const start = new Date(today)


  for (let i = 0; i < 120; i++) {
    const d = new Date(start)
    d.setUTCDate(start.getUTCDate() + i)

    const yyyy = d.getUTCFullYear()
    const mm = String(d.getUTCMonth() + 1).padStart(2, '0')
    const dd = String(d.getUTCDate()).padStart(2, '0')
    const dateStr = `${yyyy}-${mm}-${dd}`

    const label = i === 0 ? 'Сегодня' : i === 1 ? 'Завтра' : DAY_SHORT[d.getUTCDay()]

    days.push({ date: dateStr, d: d.getUTCDate(), label })
  }

  return days
}

interface Props {
  eventDates: Set<string>
  selected: string | null
  onSelect: (date: string | null) => void
}

export default function EventCalendar({ eventDates, selected, onSelect }: Props) {
  // buildDays only depends on the current date — memoize so it runs once per mount
  const days = useMemo(() => buildDays(), [])
  const scrollRef = useRef<HTMLDivElement>(null)
  const todayRef = useRef<HTMLButtonElement>(null)
  const [visibleMonth, setVisibleMonth] = useState((days[0]?.date ?? '').slice(0, 7))
  const [direction, setDirection] = useState(1)

  useEffect(() => {
    const container = scrollRef.current
    if (!container) return
    let frame = 0
    let previousLeft = container.scrollLeft
    const update = () => {
      const center = container.scrollLeft + container.clientWidth / 2
      const buttons = Array.from(container.querySelectorAll<HTMLButtonElement>('[data-date]'))
      const day = buttons.reduce<HTMLButtonElement | null>((closest, button) =>
        !closest || Math.abs(button.offsetLeft + button.offsetWidth / 2 - center) < Math.abs(closest.offsetLeft + closest.offsetWidth / 2 - center) ? button : closest, null)
      if (day?.dataset.date) setVisibleMonth(day.dataset.date.slice(0, 7))
      setDirection(container.scrollLeft >= previousLeft ? 1 : -1)
      previousLeft = container.scrollLeft
    }
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update) }
    update()
    container.addEventListener('scroll', schedule, { passive: true })
    const observer = new ResizeObserver(schedule)
    observer.observe(container)
    return () => { cancelAnimationFrame(frame); container.removeEventListener('scroll', schedule); observer.disconnect() }
  }, [])

  // Scroll to today on mount
  useEffect(() => {
    if (todayRef.current && scrollRef.current) {
      const el = todayRef.current
      const container = scrollRef.current
      const offset = el.offsetLeft - container.offsetWidth / 2 + el.offsetWidth / 2
      container.scrollTo({ left: offset, behavior: 'smooth' })
    }
  }, [])

  // days[0] is today in Moscow
  const todayStr = days[0]?.date ?? ''

  const [year, month] = visibleMonth.split('-')

  return (
    <div className="event-calendar min-w-0">
      <div className="mb-3 flex items-center gap-3">
        <div className="calendar-month inline-flex min-h-[44px] items-center gap-2 overflow-hidden py-2 text-white" aria-live="polite" aria-atomic="true">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4M17 3v4M3 11h18"/></svg>
          <span key={visibleMonth} className={direction > 0 ? 'calendar-month-name' : 'calendar-month-name calendar-month-name--back'}>
            <strong className="text-base font-bold">{MONTH_NAMES[Number(month) - 1]}</strong> <span className="text-sm text-white">{year}</span>
          </span>
        </div>
      </div>
    <div
      ref={scrollRef}
      className="relative flex items-stretch gap-1.5 overflow-x-auto scrollbar-hide snap-x touch-pan-xy px-1 py-1 scroll-pl-1"
      role="group"
      aria-label="Даты концертов"
    >
      {days.map((day, index) => {
        const hasEvent = eventDates.has(day.date)
        const isToday = day.date === todayStr
        const isSelected = day.date === selected
        const month = day.date.slice(0, 7)
        const startsMonth = index > 0 && days[index - 1].date.slice(0, 7) !== month

        return (
          <Fragment key={day.date}>
            {startsMonth && <div data-month-start={month} className="calendar-month-divider flex shrink-0 snap-start items-center border-l border-white/20 pl-4 pr-3 mx-1" aria-hidden="true">
              <span className="whitespace-nowrap text-sm font-bold text-white">{MONTH_NAMES[Number(day.date.slice(5, 7)) - 1]} {day.date.slice(0, 4)}</span>
            </div>}
          <button
            data-date={day.date}
            ref={isToday ? todayRef : undefined}
            aria-pressed={isSelected}
            aria-label={`${day.d} ${MONTH_NAMES[Number(day.date.slice(5, 7)) - 1]} ${day.date.slice(0, 4)}, ${day.label}` }
            onClick={() => onSelect(isSelected ? null : day.date)}
            className={[
              'flex-shrink-0 snap-start min-w-[64px] min-h-[64px] flex flex-col items-center justify-center gap-1 rounded-xl transition-colors duration-200',
              isSelected
                ? 'bg-red text-bg'
                : hasEvent
                ? 'bg-surface-2 border border-border text-cream hover:bg-surface-hover'
                : 'bg-transparent border border-transparent text-muted hover:text-cream',
            ].join(' ')}
          >
            <span
              className={[
                'text-[11px] font-semibold uppercase tracking-wider leading-none',
                isSelected ? 'text-bg/75' : 'text-muted',
              ].join(' ')}
            >
              {day.label}
            </span>

            <span
              className={[
                'text-base font-bold leading-none',
                isSelected ? 'text-bg' : hasEvent ? 'text-cream' : 'text-muted',
              ].join(' ')}
            >
              {day.d}
            </span>

            <span
              className={[
                'w-1 h-1 rounded-full',
                hasEvent
                  ? isSelected ? 'bg-bg/75' : 'bg-gold'
                  : 'bg-transparent',
              ].join(' ')}
            />
          </button>
          </Fragment>
        )
      })}
    </div>
    </div>
  )
}
