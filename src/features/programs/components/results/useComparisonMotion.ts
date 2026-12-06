import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { captureCard, flyCard, popToken } from './comparison-motion'

export function useComparisonMotion(enabled: boolean) {
  const root = useRef<HTMLDivElement>(null)
  const layer = useRef<HTMLDivElement>(null)
  const finishFlight = useRef<(() => void) | null>(null)
  const [flyingId, setFlyingId] = useState<string | null>(null)

  useEffect(() => {
    if (!enabled) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const overlay = layer.current
    function settle() {
      finishFlight.current?.()
      overlay?.replaceChildren()
    }
    window.addEventListener('resize', settle)
    preference.addEventListener('change', settle)
    return () => {
      window.removeEventListener('resize', settle)
      preference.removeEventListener('change', settle)
      settle()
    }
  }, [enabled])

  function change(id: string, adding: boolean, commit: () => void, fromTray = false) {
    const page = root.current
    const overlay = layer.current
    if (!enabled || !page || !overlay) {
      commit()
      return
    }
    finishFlight.current?.()
    const motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const key = CSS.escape(id)
    const card = page.querySelector<HTMLElement>(`article[data-provider-id="${key}"]`)
    const tokenSelector = `li[data-token-id="${key}"]`
    const previous = Array.from(page.querySelectorAll<HTMLElement>('li[data-token-id]'))
    const token = page.querySelector<HTMLElement>(tokenSelector)
    const nextFocus = token && (token.nextElementSibling || token.previousElementSibling)?.querySelector('button')
    const list = page.querySelector<HTMLElement>('ul[aria-label="Daycare providers"]')
    const top = list?.getBoundingClientRect().top
    const positions = motion ? previous.map(item => [item, item.getBoundingClientRect()] as const) : []
    const source = motion && adding && card ? captureCard(card) : null
    if (motion && !adding && token) popToken(token, overlay)
    flushSync(() => {
      setFlyingId(source ? id : null)
      commit()
    })

    if (fromTray) {
      const focusTarget = nextFocus ?? card?.querySelector('input') ?? page.querySelector<HTMLElement>('h1')
      if (focusTarget?.tagName === 'H1') focusTarget.tabIndex = -1
      focusTarget?.focus({ preventScroll: true })
    }
    for (const [item, before] of positions) {
      if (!item.isConnected) continue
      item.getAnimations().forEach(animation => animation.cancel())
      const after = item.getBoundingClientRect()
      const dx = before.left - after.left
      const dy = before.top - after.top
      if (dx || dy) item.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }],
        { delay: adding ? 0 : 85, fill: 'backwards', duration: 195, easing: 'cubic-bezier(.2,.75,.25,1)' })
    }
    if (motion && list && top !== undefined) {
      const offset = top - list.getBoundingClientRect().top
      if (Math.abs(offset) > 1) list.animate([{ transform: `translateY(${offset}px)` }, { transform: 'none' }],
        { duration: 185, easing: 'cubic-bezier(.2,.75,.25,1)' })
    }
    const destination = page.querySelector<HTMLElement>(tokenSelector)
    if (source && destination) {
      finishFlight.current = flyCard(source, destination, overlay, () => {
        finishFlight.current = null
        setFlyingId(null)
      })
    } else if (source) setFlyingId(null)
  }
  return { root, layer, flyingId, change }
}
