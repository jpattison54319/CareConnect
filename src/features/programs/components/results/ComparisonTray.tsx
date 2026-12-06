import { useLayoutEffect, useRef } from 'react'
import { Button } from '../../../../design-system/components/button/Button'
import { MAX_COMPARISON_LIMIT } from '../../data/comparison-storage'
import { getProviderById } from '../../data/providers'
import styles from './ComparisonTray.module.css'

type Props = {
  ids: string[]
  flyingId: string | null
  onRemove: (id: string) => void
  onCompare: () => void
}

export function ComparisonTray({ ids, flyingId, onRemove, onCompare }: Props) {
  const tray = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const element = tray.current
    const header = document.querySelector('header')
    if (!element || !header) return
    const measure = () => element.style.setProperty('--header-height', header.getBoundingClientRect().height + 'px')
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(header)
    return () => observer.disconnect()
  }, [])

  const landed = ids.length - Number(flyingId !== null && ids.includes(flyingId))
  return <section className={styles.tray} aria-label="Daycare comparison" ref={tray}>
    <div>
      <h2>Comparison list</h2>
      <span className={styles.count} role="status">{ids.length} of {MAX_COMPARISON_LIMIT} selected</span>
    </div>
    <ul className={styles.selection} aria-label="Selected daycares">
      {ids.map(id => {
        const provider = getProviderById(id)
        return provider && <li key={id} className={styles.token} data-token-id={id} data-flying={flyingId === id || undefined}>
          <img className={styles.thumb} src={provider.imageSrc} alt="" />
          <span className={styles.name}>{provider.shortName || provider.name}</span>
          <button className={styles.remove} type="button" aria-label={`Remove ${provider.name} from comparison`} onClick={() => onRemove(id)}>×</button>
        </li>
      })}
    </ul>
    {landed >= 2 && <Button className={styles.launch} variant="primary" size="compact" onClick={onCompare} aria-label={`Compare ${ids.length} providers`}>
      <span className={styles.fullLabel}>Compare {ids.length} providers</span>
      <span className={styles.shortLabel}>Compare ({ids.length})</span>
    </Button>}
  </section>
}
