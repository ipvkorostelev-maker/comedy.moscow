'use client'

import { useEffect, useState } from 'react'

const PHRASES = [
  'Проверяем микрофон…',
  'Настраиваем свет…',
  'Готовим сцену…',
  'Рассаживаем первый ряд…',
  'Комики уже за кулисами…',
  'Ещё мгновение — и начинаем!',
]

export default function LoadingScreen() {
  const [phrase, setPhrase] = useState(0)
  useEffect(() => {
    const timer = window.setInterval(() => setPhrase(current => (current + 1) % PHRASES.length), 2400)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-6" role="status">
      <span className="sr-only">Загружаем страницу</span>
      <div className="flex flex-col items-center gap-5" aria-hidden="true">
        <div className="relative">
          <div className="w-12 h-12 rounded-full border-2 border-transparent border-t-red animate-spin" style={{ animationDuration: '0.9s' }} />
          <div className="absolute inset-1 rounded-full border border-red/20 animate-pulse" />
        </div>
        <div className="flex min-h-[48px] w-full max-w-[320px] items-start justify-center text-center">
          <p key={phrase} className="loading-phrase font-serif text-sm font-semibold leading-6 text-cream/80">{PHRASES[phrase]}</p>
        </div>
      </div>
    </div>
  )
}
