import { Button } from '../../../design-system/components/button/Button'
import { Wordmark } from '../../../design-system/components/text/Wordmark'
import { HeaderNavigation, type HeaderNavigationItem } from './HeaderNavigation'
import { ProfileMenu, type ProfileMenuProps } from './ProfileMenu'
import styles from './SiteHeader.module.css'

export interface SiteHeaderProps {
  variant?: 'guest-light' | 'guest-dark' | 'member'
  homeHref: string
  onHome?: () => void
  items: readonly HeaderNavigationItem[]
  activeId?: string
  profile?: ProfileMenuProps
  onLogin?: () => void
  onJoin?: () => void
  className?: string
}

export function SiteHeader({
  variant = 'guest-light',
  homeHref,
  onHome,
  items,
  activeId,
  profile,
  onLogin,
  onJoin,
  className = '',
}: SiteHeaderProps) {
  return (
    <header className={`${styles.header} ${className}`} data-variant={variant}>
      <a className={styles.home} href={homeHref} onClick={onHome && ((event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        onHome()
      })}>
        <Wordmark inverse={variant === 'guest-dark'} className={styles.wordmark} />
      </a>
      <HeaderNavigation items={items} activeId={activeId} className={styles.navigation} collapsible />
      {variant === 'member' && profile && (
        <div className={styles.account}><ProfileMenu {...profile} /></div>
      )}
      {variant !== 'member' && (onLogin || onJoin) && (
        <div className={styles.account}>
          {onLogin && <Button variant="tertiary" className={styles.login} onClick={onLogin}>Log in</Button>}
          {onJoin && <Button variant="primary" className={styles.join} onClick={onJoin}>Join now</Button>}
        </div>
      )}
    </header>
  )
}
