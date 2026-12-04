'use client'

import { useEffect, useId, useRef, useState } from 'react'

// Every contour has the same four cubic segments, so SVG can interpolate the shapes.
function oval(cx: number, cy: number, rx: number, ry: number, slope = 0) {
  const k = 0.5523
  const points = [cx + rx, cy, cx + rx, cy + k * ry, cx + k * rx, cy + ry, cx, cy + ry,
    cx - k * rx, cy + ry, cx - rx, cy + k * ry, cx - rx, cy,
    cx - rx, cy - k * ry, cx - k * rx, cy - ry, cx, cy - ry,
    cx + k * rx, cy - ry, cx + rx, cy - k * ry, cx + rx, cy]
  return points.map((value, index) => index % 2 ? value + slope * (points[index - 1] - cx) : value)
}

function heart(cx: number) {
  return [cx, 30, cx - 3, 27, cx - 10, 23, cx - 9, 18,
    cx - 8, 13, cx - 3, 12, cx, 17, cx + 3, 12, cx + 8, 13, cx + 9, 18,
    cx + 10, 23, cx + 3, 27, cx, 30]
}

function contour(points: number[]) {
  return `M ${points.slice(0, 2).join(' ')} ${[0, 1, 2, 3].map(i => `C ${points.slice(2 + i * 6, 8 + i * 6).join(' ')}`).join(' ')} Z`
}

const SMILE = [14, 37, 18, 54, 46, 54, 50, 37, 48, 36, 46, 35, 44, 35, 40, 46, 24, 46, 20, 35, 18, 35, 16, 36, 14, 37]
const EXPRESSIONS = [
  { name: 'smile', left: oval(20, 22, 6, 6), right: oval(44, 22, 6, 6), mouth: SMILE, color: '#fff6e9', glow: '#fff3bc', tilt: 0, blush: 0 },
  { name: 'love', left: heart(20), right: heart(44), mouth: SMILE, color: '#ffb9ce', glow: '#ff66a1', tilt: -3, blush: 0.25 },
  { name: 'shy', left: oval(20, 25, 6, 1.8, 0.1), right: oval(44, 25, 6, 1.8, -0.1), mouth: [24, 40, 27, 47, 37, 47, 40, 40, 39, 39, 38, 39, 37, 39, 35, 43, 29, 43, 27, 39, 26, 39, 25, 39, 24, 40], color: '#ffd3b4', glow: '#ff9f86', tilt: 5, blush: 0.7 },
  { name: 'doubt', left: oval(20, 24, 6, 2), right: oval(44, 21, 5.5, 7), mouth: [18, 43, 25, 37, 34, 47, 46, 39, 47, 40, 47, 41, 46, 42, 35, 51, 26, 41, 19, 46, 18, 45, 18, 44, 18, 43], color: '#fff0a1', glow: '#ffe83c', tilt: -5, blush: 0 },
  { name: 'angry', left: oval(20, 23, 7, 2.8, 0.4), right: oval(44, 23, 7, 2.8, -0.4), mouth: [19, 46, 23, 33, 41, 33, 45, 46, 44, 47, 42, 47, 40, 46, 36, 39, 28, 39, 24, 46, 22, 47, 20, 47, 19, 46], color: '#ffad8c', glow: '#ff583f', tilt: 0, blush: 0 },
  { name: 'surprise', left: oval(20, 21, 6.5, 7), right: oval(44, 21, 6.5, 7), mouth: oval(32, 43, 6, 8), color: '#fff7d0', glow: '#ffe38b', tilt: 0, blush: 0 },
]
const FRAMES = [...EXPRESSIONS.flatMap(expression => [expression, expression]), EXPRESSIONS[0]]
const TIMES = '0;0.1;0.166667;0.266667;0.333333;0.433333;0.5;0.6;0.666667;0.766667;0.833333;0.933333;1'
const SPLINES = Array(12).fill('0.45 0 0.55 1').join(';')
const TIMING = { dur: '18s', repeatCount: 'indefinite', keyTimes: TIMES, calcMode: 'spline' as const, keySplines: SPLINES }

export default function EmotionMark() {
  const glowId = `emotion-glow-${useId().replace(/:/g, '')}`
  const svg = useRef<SVGSVGElement>(null)
  const [reduced, setReduced] = useState(true)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(preference.matches)
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const update = () => {
      if (paused || reduced || document.hidden) svg.current?.pauseAnimations()
      else svg.current?.unpauseAnimations()
    }
    update()
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [paused, reduced])

  return (
    <button type="button" className="emotion-mark" aria-label={reduced ? 'Улыбка — анимация отключена' : paused ? 'Продолжить анимацию эмоций' : 'Приостановить анимацию эмоций'} aria-pressed={paused} disabled={reduced} title={paused ? 'Продолжить анимацию' : 'Приостановить анимацию'} onClick={() => setPaused(value => !value)}>
      <svg ref={svg} viewBox="0 0 64 64" width="36" height="36" aria-hidden="true" focusable="false">
        <defs>
          <filter id={glowId} x="-24" y="-24" width="112" height="112" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceAlpha" stdDeviation="5" result="soft-shape" />
            <feFlood floodColor={EXPRESSIONS[0].glow} floodOpacity="0.8" result="emotion-light">
              {!reduced && <animate attributeName="flood-color" values={FRAMES.map(frame => frame.glow).join(';')} {...TIMING} />}
            </feFlood>
            <feComposite in="emotion-light" in2="soft-shape" operator="in" result="halo" />
            <feMerge><feMergeNode in="halo" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <g className="emotion-mark__face" fill={EXPRESSIONS[0].color} filter={`url(#${glowId})`}>
          {!reduced && <animate attributeName="fill" values={FRAMES.map(frame => frame.color).join(';')} {...TIMING} />}
          {!reduced && <animateTransform attributeName="transform" type="rotate" values={FRAMES.map(frame => `${frame.tilt} 32 32`).join(';')} {...TIMING} />}
          {(['left', 'right', 'mouth'] as const).map(part => (
            <path key={part} data-face-part={part} d={contour(EXPRESSIONS[0][part])}>
              {!reduced && <animate attributeName="d" values={FRAMES.map(frame => contour(frame[part])).join(';')} {...TIMING} />}
            </path>
          ))}
          {[16, 48].map(cx => <ellipse key={cx} cx={cx} cy="35" rx="4" ry="2" fill="#ff9fac" opacity="0">
            {!reduced && <animate attributeName="opacity" values={FRAMES.map(frame => frame.blush).join(';')} {...TIMING} />}
          </ellipse>)}
        </g>
      </svg>
    </button>
  )
}
