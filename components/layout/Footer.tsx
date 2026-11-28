'use client'

import Link from 'next/link'
import { useConsent } from '@/components/providers/ConsentProvider'

export default function Footer() {
  const { openSettings } = useConsent()
  return (
    <footer className="border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <p className="font-serif font-black text-cream text-lg uppercase tracking-wide mb-3">
              comedy.moscow
            </p>
            <p className="text-xs text-muted leading-relaxed max-w-[220px] mb-5">
              Стендап-концерты в Москве и других городах. Афиша, составы, билеты онлайн.
            </p>
            <div className="flex items-center gap-2.5">
              <a href="https://vk.com/lb_events_team" target="_blank" rel="noopener noreferrer" aria-label="ВКонтакте" className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 border border-white/8 text-cream/40 hover:text-cream/80 hover:bg-white/8 transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M15.07 2H8.93C3.33 2 2 3.33 2 8.93v6.14C2 20.67 3.33 22 8.93 22h6.14C20.67 22 22 20.67 22 15.07V8.93C22 3.33 20.67 2 15.07 2zm3.08 13.56h-1.6c-.6 0-.79-.48-1.87-1.58-.94-.93-1.35-.93-1.35 0v1.43c0 .44-.14.58-1.26.58-1.86 0-3.92-1.13-5.37-3.24C5.48 10.3 5 8.24 5 7.82c0-.25.1-.49.58-.49h1.6c.43 0 .6.2.77.67.85 2.44 2.27 4.58 2.86 4.58.22 0 .32-.1.32-.65V9.56c-.07-1.17-.68-1.27-.68-1.69 0-.21.17-.43.45-.43h2.52c.36 0 .49.19.49.62v3.33c0 .36.16.49.27.49.22 0 .4-.13.8-.54 1.24-1.39 2.13-3.52 2.13-3.52.12-.25.32-.49.75-.49h1.6c.48 0 .59.25.48.59-.2.93-2.14 3.66-2.14 3.66-.17.28-.24.4 0 .71.17.23.73.71 1.1 1.14.68.77 1.2 1.42 1.34 1.87.13.44-.1.67-.54.67z"/>
                </svg>
              </a>
              <a href="https://t.me/lb_events" target="_blank" rel="noopener noreferrer" aria-label="Telegram" className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 border border-white/8 text-cream/40 hover:text-cream/80 hover:bg-white/8 transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Main nav */}
          <nav aria-label="Футер — разделы" className="flex flex-col gap-2.5">
            <p className="text-[10px] text-muted uppercase tracking-[0.15em] mb-1">Разделы</p>
            <Link href="/" className="text-sm text-muted hover:text-cream transition-colors">Главная</Link>
            <Link href="/events" className="text-sm text-muted hover:text-cream transition-colors">События</Link>
            <Link href="/tours" className="text-sm text-muted hover:text-cream transition-colors">Гастроли</Link>
            <Link href="/artists" className="text-sm text-muted hover:text-cream transition-colors">Артисты</Link>
            <Link href="/contacts" className="text-sm text-muted hover:text-cream transition-colors">Контакты</Link>
          </nav>

          {/* Corporate */}
          <nav aria-label="Футер — мероприятия" className="flex flex-col gap-2.5">
            <p className="text-[10px] text-muted uppercase tracking-[0.15em] mb-1">Мероприятия</p>
            <Link href="/corporate" className="text-sm text-muted hover:text-cream transition-colors">Корпоративные события</Link>
            <p className="text-[10px] text-muted uppercase tracking-[0.15em] mb-0 mt-4">Возврат билетов</p>
            <a href="https://yandex.ru/support/afisha/ru/theatre-return" target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-cream transition-colors">Яндекс Билеты</a>
            <a href="https://intickets.ru/refund/" target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-cream transition-colors">Intickets</a>
            <a href="https://support.ticketscloud.com/ru/articles/685400-%D0%B2%D0%BE%D0%B7%D0%B2%D1%80%D0%B0%D1%82-%D0%B1%D0%B8%D0%BB%D0%B5%D1%82%D0%B0-%D0%B4%D0%BB%D1%8F-%D0%B7%D1%80%D0%B8%D1%82%D0%B5%D0%BB%D0%B5%D0%B9" target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-cream transition-colors">Ticketscloud</a>
          </nav>

          {/* Legal */}
          <nav aria-label="Футер — правовые документы" className="flex flex-col gap-2.5">
            <p className="text-[10px] text-muted uppercase tracking-[0.15em] mb-1">Документы</p>
            <Link href="/offer" className="text-sm text-muted hover:text-cream transition-colors">Публичная оферта</Link>
            <Link href="/privacy" className="text-sm text-muted hover:text-cream transition-colors">Политика конфиденциальности</Link>
            <button
              type="button"
              onClick={openSettings}
              className="text-left text-sm text-muted hover:text-cream transition-colors"
            >
              Настройки cookie
            </button>
          </nav>
        </div>

        <div className="border-t border-border pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="text-[11px] text-cream/50 leading-relaxed">
            ИП Коростелев Владимир Дмитриевич · ИНН 310803160158 · ОГРНИП 322310000023570
          </p>
          <p className="text-xs text-cream/50">© 2026 comedy.moscow</p>
        </div>
      </div>
    </footer>
  )
}
