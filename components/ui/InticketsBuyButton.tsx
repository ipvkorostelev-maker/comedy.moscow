'use client'

import { getTicketProvider } from '@/lib/utils'
import { trackGoal } from '@/lib/analytics'

interface InticketsBuyButtonProps {
  url: string
  className?: string
  variant?: 'default' | 'event'
  label?: string
  subtitle?: string
  /** Скрыть подпись билетного оператора под кнопкой */
  soldOut?: boolean
  hideProvider?: boolean
}

export default function InticketsBuyButton({ url, className = '', variant = 'default', label = 'Купить билет', subtitle, hideProvider = false, soldOut = false }: InticketsBuyButtonProps) {
  const provider = subtitle ?? getTicketProvider(url)

  return (
    <div>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackGoal(108210320, 'buy_ticket_click')}
        className={`inline-flex items-center justify-center text-white text-sm font-bold px-7 py-3.5 rounded-xl transition-all hover:brightness-110 active:scale-95 ${className}`}
        style={soldOut ? { backgroundColor: '#595959', color: '#ffffff', boxShadow: 'none' } : { backgroundColor: variant === 'event' ? '#FFDF55' : 'rgb(var(--site-accent))', color: 'rgb(var(--site-bg))', boxShadow: '0 4px 14px rgb(var(--site-accent) / 0.12)' }}
      >
        {label}
      </a>
      {!hideProvider && provider && <p className="text-[10px] text-muted text-center mt-1.5">{provider}</p>}
    </div>
  )
}
