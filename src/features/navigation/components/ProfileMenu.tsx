import { useEffect, useId, useRef } from 'react'
import { Icon } from '../../../design-system/components/icon/Icon'
import { profileAvatarSrc } from '../../../design-system/components/icon/brand-assets'
import styles from './ProfileMenu.module.css'

export interface ProfileMenuProps {
  displayName: string
  avatarSrc?: string
  open: boolean
  onOpenChange: (open: boolean) => void
  onOpenProfile?: () => void
  onAccountSettings?: () => void
  onCareNeeds?: () => void
  onLogout: () => void
  className?: string
}

export function ProfileMenu({
  displayName,
  avatarSrc = profileAvatarSrc,
  open,
  onOpenChange,
  onOpenProfile,
  onAccountSettings,
  onCareNeeds,
  onLogout,
  className = '',
}: ProfileMenuProps) {
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) {
        onOpenChange(false)
      }
    }

    document.addEventListener('pointerdown', dismissOutside)
    return () => document.removeEventListener('pointerdown', dismissOutside)
  }, [open, onOpenChange])

  function closeWithFocus(action?: () => void) {
    onOpenChange(false)
    trigger.current?.focus({ preventScroll: true })
    action?.()
  }

  return (
    <div
      ref={root}
      className={`${styles.profile} ${className}`}
      onBlur={(event) => {
        if (open && !event.currentTarget.contains(event.relatedTarget)) onOpenChange(false)
      }}
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          event.preventDefault()
          event.stopPropagation()
          closeWithFocus()
        }
      }}
    >
      {onOpenProfile ? (
        <div className={styles.trigger} data-split="">
          <button className={styles.nameAction} type="button" onClick={onOpenProfile}>
            <img alt="" src={avatarSrc} width={36} height={36} className={styles.avatar} />
            <span className={styles.name} title={displayName}>{displayName}</span>
          </button>
          <button
            className={styles.menuAction}
            type="button"
            ref={trigger}
            aria-label="Account menu"
            aria-expanded={open}
            aria-controls={id}
            onClick={() => onOpenChange(!open)}
          >
            <Icon name="chevron-down" className={styles.chevron} />
          </button>
        </div>
      ) : (
        <button
          className={styles.trigger}
          type="button"
          ref={trigger}
          aria-expanded={open}
          aria-controls={id}
          onClick={() => onOpenChange(!open)}
        >
          <img alt="" src={avatarSrc} width={36} height={36} className={styles.avatar} />
          <span className={styles.name} title={displayName}>{displayName}</span>
          <Icon name="chevron-down" className={styles.chevron} />
        </button>
      )}
      <div className={styles.panel} id={id} hidden={!open}>
        {onAccountSettings ? (
          <button className={styles.settings} type="button" onClick={() => closeWithFocus(onAccountSettings)}>
            Account settings
          </button>
        ) : <span className={styles.settings}>Account settings</span>}
        {onCareNeeds ? (
          <button className={styles.priorities} type="button" onClick={() => closeWithFocus(onCareNeeds)}>
            Care needs &amp; priorities
          </button>
        ) : <span className={styles.priorities}>Care needs &amp; priorities</span>}
        <hr className={styles.divider} aria-hidden="true" />
        <button className={styles.logout} type="button" onClick={() => closeWithFocus(onLogout)}>
          Log out
        </button>
      </div>
    </div>
  )
}
