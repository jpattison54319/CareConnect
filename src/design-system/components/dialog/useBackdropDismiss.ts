import { useRef, type MouseEvent, type PointerEvent } from 'react'

function isBackdrop(event: MouseEvent<HTMLDialogElement>) {
  if (event.target !== event.currentTarget) return false
  const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect()
  return event.clientX < left || event.clientX >= right || event.clientY < top || event.clientY >= bottom
}

export function useBackdropDismiss(dismiss: () => void, enabled = true) {
  const startedOutside = useRef(false)

  return {
    onPointerDown(event: PointerEvent<HTMLDialogElement>) {
      startedOutside.current = enabled && event.button === 0 && isBackdrop(event)
    },
    onPointerCancel() {
      startedOutside.current = false
    },
    onClick(event: MouseEvent<HTMLDialogElement>) {
      const shouldDismiss = enabled && startedOutside.current && isBackdrop(event)
      startedOutside.current = false
      if (shouldDismiss) dismiss()
    },
  }
}
