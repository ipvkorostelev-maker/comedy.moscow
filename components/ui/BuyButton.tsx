'use client'

import { getTicketProvider } from '@/lib/utils'
import { trackGoal } from '@/lib/analytics'

interface BuyButtonProps {
  ticketType?: 'yandex' | 'external'
  ticketUrl?: string
  yandexWidgetId?: string
  className?: string
  label?: string
  subtitle?: string
  variant?: 'default' | 'event'
  /** Скрыть подпись билетного оператора под кнопкой */
  soldOut?: boolean
  hideProvider?: boolean
}

export default function BuyButton({
  ticketType,
  ticketUrl,
  yandexWidgetId,
  className = '',
  label = 'Купить билет',
  subtitle,
  variant = 'default',
  hideProvider = false,
  soldOut = false,
}: BuyButtonProps) {
  const isYandex = ticketType === 'yandex' && !!yandexWidgetId
  const provider = subtitle ?? getTicketProvider(ticketUrl) ?? (isYandex ? 'Яндекс Билеты' : null)

  function trackBuyGoal() {
    trackGoal(108210320, 'buy_ticket_click')
  }

  function handleYandex(e: React.MouseEvent) {
    e.preventDefault()
    trackBuyGoal()
    const d = (window as any).YandexTicketsDealer
    if (d && typeof d.push === 'function') {
      // yandexWidgetId format: "ticketsteam-4063@60615011" — extract session ID after @
      const sessionId = yandexWidgetId!.includes('@')
        ? yandexWidgetId!.split('@')[1]
        : yandexWidgetId
      d.push(['getDealer', function (dealer: any) {
        dealer.open({
          id: sessionId,
          type: 'session',
        })
      }])
    }
  }

  const cls = `group inline-flex items-center justify-center gap-2.5 text-black text-base font-extrabold px-8 py-4 min-h-[52px] rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.98] ${className}`
  const s = soldOut
    ? { backgroundColor: '#595959', color: '#ffffff', boxShadow: 'none' }
    : variant === 'event'
    ? { backgroundColor: '#FFDF55', color: 'rgb(var(--site-bg))', boxShadow: 'none' }
    : { backgroundColor: 'rgb(var(--site-accent))', color: 'rgb(var(--site-bg))', boxShadow: '0 6px 24px rgb(var(--site-accent) / 0.12)' }

  if (isYandex) {
    return (
      <div>
        <button type="button" onClick={handleYandex} className={cls} style={s}>
          {label}
        </button>
        {!hideProvider && provider && <p className="text-[10px] text-muted text-center mt-1.5">{provider}</p>}
      </div>
    )
  }

  if (ticketUrl) {
    return (
      <div>
        <a href={ticketUrl} target="_blank" rel="noopener noreferrer" className={cls} style={s} onClick={trackBuyGoal}>
          {label}
        </a>
        {!hideProvider && provider && <p className="text-[10px] text-muted text-center mt-1.5">{provider}</p>}
      </div>
    )
  }

  return (
    <div>
      <span className={`${cls} opacity-50 cursor-default pointer-events-none`} style={s}>
        {label}
      </span>
      {!hideProvider && provider && <p className="text-[10px] text-muted text-center mt-1.5">{provider}</p>}
    </div>
  )
}
