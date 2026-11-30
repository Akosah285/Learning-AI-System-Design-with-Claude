import { useEffect, useRef, type ReactNode } from 'react'

interface ModalProps {
  open: boolean
  label: string
  fallbackFocusId?: string
  onClose?: () => void
  children: ReactNode
  maxWidth?: string
}

export function Modal({ open, label, fallbackFocusId, onClose, children, maxWidth = '640px' }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!open || !dialog) return
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true })
      } else if (fallbackFocusId) {
        document.getElementById(fallbackFocusId)?.focus({ preventScroll: true })
      }
    }
  }, [open, fallbackFocusId])

  return (
    <dialog ref={ref} className="wb-dialog" aria-label={label} style={{ maxWidth }}
      onCancel={event => {
        event.preventDefault()
        onClose?.()
      }}
      onClick={event => {
        if (event.target === event.currentTarget) onClose?.()
      }}>
      <div className="wb-dialog-content">{children}</div>
    </dialog>
  )
}
