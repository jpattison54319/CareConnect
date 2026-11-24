import { useEffect, useId, useLayoutEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react'
import { FormField } from '../form-field/FormField'
import birthChevron from './birth-chevron.svg'
import careChevron from './care-chevron.svg'
import styles from './SelectField.module.css'

export type SelectOption = {
  value: string
  label: string
  disabled?: boolean
}

type SelectFieldProps = {
  label: string
  value: string
  onValueChange: (value: string) => void
  options: readonly SelectOption[]
  appearance?: 'careType' | 'birthDate' | 'input'
  placeholder?: string
  name?: string
  id?: string
  description?: ReactNode
  required?: boolean
  error?: string
  disabled?: boolean
  className?: string
}

export function SelectField({
  label,
  value,
  onValueChange,
  options,
  appearance = 'careType',
  placeholder,
  name,
  id,
  description,
  required = false,
  error,
  disabled = false,
  className = '',
}: SelectFieldProps) {
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const validator = useRef<HTMLInputElement>(null)
  const listbox = useRef<HTMLDivElement>(null)
  const errorId = useId()
  const typeahead = useRef({ term: '', timestamp: 0 })
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const [showRequiredError, setShowRequiredError] = useState(false)
  const expanded = open && !disabled
  const selectedIndex = options.findIndex((option) => option.value === value)
  const selected = options[selectedIndex]
  const validationValue = selected && !selected.disabled ? value : ''
  const missing = required && !disabled && validationValue === ''
  const message = disabled ? undefined : error || (showRequiredError && missing ? `Select a value for ${label}.` : undefined)
  // Birth month and year reopen the same placeholder-labelled Figma variant from every selection.
  const showPlaceholder = !selected || (appearance === 'birthDate' && expanded)

  if (disabled && open) setOpen(false)
  if (showRequiredError && !missing) setShowRequiredError(false)

  useLayoutEffect(() => {
    const control = validator.current
    if (control) {
      // The unnamed validator can block submission without changing the field's submitted value.
      control.value = validationValue
      control.defaultValue = validationValue
    }
  }, [required, validationValue])

  useEffect(() => {
    if (!expanded) return
    function closeOnOutsidePress(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', closeOnOutsidePress)
    return () => document.removeEventListener('pointerdown', closeOnOutsidePress)
  }, [expanded])

  useLayoutEffect(() => {
    const menu = listbox.current
    const button = trigger.current
    if (!expanded || !menu || !button) return

    const viewport = window.visualViewport
    const dialog = root.current?.closest('dialog[open]')
    const scrollPanel = root.current?.closest('[data-wizard-scroll]')
    function fitMenu() {
      if (!menu || !button) return
      const top = viewport?.offsetTop ?? 0
      const bottom = top + (viewport?.height ?? window.innerHeight)
      const triggerBox = button.getBoundingClientRect()
      const dialogBox = dialog?.getBoundingClientRect()
      const gap = appearance === 'birthDate' ? 0 : 4
      const scrollBox = scrollPanel?.getBoundingClientRect()
      const above = triggerBox.top - Math.max(top, dialogBox?.top ?? top, scrollBox?.top ?? top) - gap
      const below = Math.min(bottom, dialogBox?.bottom ?? bottom, scrollBox?.bottom ?? bottom) - triggerBox.bottom - gap
      const fullHeight = menu.scrollHeight + menu.offsetHeight - menu.clientHeight
      const placeAbove = below < fullHeight && above > below

      menu.dataset.placement = placeAbove ? 'above' : 'below'
      menu.style.maxBlockSize = `${Math.max(1, Math.floor(placeAbove ? above : below))}px`
    }

    fitMenu()
    window.addEventListener('scroll', fitMenu, true)
    window.addEventListener('resize', fitMenu)
    viewport?.addEventListener('resize', fitMenu)
    return () => {
      window.removeEventListener('scroll', fitMenu, true)
      window.removeEventListener('resize', fitMenu)
      viewport?.removeEventListener('resize', fitMenu)
    }
  }, [appearance, expanded, options.length])

  useLayoutEffect(() => {
    if (!expanded || activeIndex < 0) return
    const menu = listbox.current
    const option = menu?.children[activeIndex]
    if (!menu || !(option instanceof HTMLElement)) return

    if (option.offsetTop < menu.scrollTop) {
      menu.scrollTop = option.offsetTop
    } else if (option.offsetTop + option.offsetHeight > menu.scrollTop + menu.clientHeight) {
      menu.scrollTop = option.offsetTop + option.offsetHeight - menu.clientHeight
    }
  }, [activeIndex, expanded])

  function findAvailable(start: number, direction: -1 | 1) {
    for (let index = start; index >= 0 && index < options.length; index += direction) {
      if (!options[index].disabled) return index
    }
    return -1
  }

  function openList(index: number) {
    typeahead.current = { term: '', timestamp: 0 }
    setActiveIndex(index)
    setOpen(true)
  }

  function select(index: number) {
    const option = options[index]
    if (!option || option.disabled || trigger.current?.matches(':disabled')) return
    onValueChange(option.value)
    setOpen(false)
    trigger.current?.focus()
  }

  function showValidationError(event: FormEvent<HTMLInputElement>) {
    event.preventDefault()
    setShowRequiredError(true)
    setOpen(false)

    const control = event.currentTarget
    const firstInvalid = Array.from(control.form?.elements ?? []).find((element) =>
      'willValidate' in element && element.willValidate && element.matches(':invalid'))
    if (!firstInvalid || firstInvalid === control) {
      requestAnimationFrame(() => {
        if (control.isConnected && control.willValidate && !control.validity.valid) trigger.current?.focus()
      })
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const direction = event.key === 'ArrowDown' ? 1 : -1
      const boundary = direction === 1 ? 0 : options.length - 1
      if (!expanded) {
        openList(selected && !selected.disabled ? selectedIndex : findAvailable(boundary, direction))
        return
      }
      const current = activeIndex >= 0 ? activeIndex : selectedIndex
      const next = findAvailable(current < 0 ? boundary : current + direction, direction)
      if (next >= 0) setActiveIndex(next)
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (!expanded) {
        openList(selected && !selected.disabled ? selectedIndex : findAvailable(0, 1))
      } else if (activeIndex >= 0) {
        select(activeIndex)
      } else {
        setOpen(false)
      }
    } else if (expanded && (event.key === 'Home' || event.key === 'End')) {
      event.preventDefault()
      setActiveIndex(event.key === 'Home' ? findAvailable(0, 1) : findAvailable(options.length - 1, -1))
    } else if (expanded && event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      setOpen(false)
    } else if (event.key.length === 1 && !event.altKey && !event.ctrlKey && !event.metaKey) {
      const key = event.key.toLowerCase()
      const timestamp = performance.now()
      const previous = typeahead.current
      const term = timestamp - previous.timestamp < 500 ? previous.term + key : key
      const findMatch = (search: string) => options.findIndex((option) =>
        !option.disabled && option.label.toLowerCase().startsWith(search))
      const match = findMatch(term)
      const index = match >= 0 ? match : findMatch(key)
      if (index >= 0) {
        event.preventDefault()
        if (!expanded) openList(index)
        else setActiveIndex(index)
        typeahead.current = { term: match >= 0 ? term : key, timestamp }
      }
    }
  }

  return (
    <FormField
      id={id}
      label={label}
      description={description}
      describedBy={message ? errorId : undefined}
      className={`${styles.field} ${styles[appearance]} ${className}`}
    >
      {(control) => (
        <>
          <div className={styles.control} ref={root}>
            <button
              {...control}
              ref={trigger}
              type="button"
              className={styles.trigger}
              disabled={disabled}
              role="combobox"
              aria-labelledby={`${control.id}-label`}
              aria-expanded={expanded}
              aria-controls={expanded ? `${control.id}-options` : undefined}
              aria-activedescendant={expanded && options[activeIndex] ? `${control.id}-option-${activeIndex}` : undefined}
              aria-required={required && !disabled ? true : undefined}
              aria-invalid={message ? true : undefined}
              data-value={value}
              onKeyDown={onKeyDown}
              onBlur={(event) => {
                if (!root.current?.contains(event.relatedTarget)) setOpen(false)
              }}
              onClick={() => {
                if (expanded) setOpen(false)
                else openList(-1)
              }}
            >
              <span className={styles.value} data-placeholder={showPlaceholder}>{showPlaceholder ? placeholder : selected?.label}</span>
              {appearance !== 'input' && <img src={appearance === 'birthDate' ? birthChevron : careChevron} alt="" />}
            </button>
            {name && <input type="hidden" name={name} value={value} disabled={disabled} />}
            {required && (
              <input
                ref={validator}
                className={styles.validator}
                type="text"
                tabIndex={-1}
                aria-hidden="true"
                disabled={disabled}
                required
                onInvalid={showValidationError}
              />
            )}
            {expanded && (
              <div
                id={`${control.id}-options`}
                ref={listbox}
                role="listbox"
                aria-labelledby={`${control.id}-label`}
                className={styles.menu}
              >
                {options.map((option, index) => (
                  <div
                    key={option.value}
                    id={`${control.id}-option-${index}`}
                    role="option"
                    aria-selected={option.value === value}
                    aria-disabled={option.disabled || undefined}
                    data-active={activeIndex === index}
                    className={styles.option}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => select(index)}
                  >
                    {option.label}
                  </div>
                ))}
              </div>
            )}
          </div>
          <div id={errorId} className={styles.error} role="alert" aria-atomic="true">{message}</div>
        </>
      )}
    </FormField>
  )
}
