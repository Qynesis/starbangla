import { useEffect, useRef } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import { Icon } from './Icon'

interface ModalProps {
  id: string
  label: string
  open: boolean
  onClose: () => void
  onKeyDown?: (event: KeyboardEvent<HTMLDialogElement>) => void
  children: ReactNode
}

/** A full-screen native dialog. It closes with Escape, a click on the background or `onClose`. */
export function Modal({ id, label, open, onClose, onKeyDown, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog || !open) return
    if (!dialog.open) dialog.showModal()
    return () => dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      id={id}
      aria-label={label}
      onCancel={(event) => {
        // The parent owns the open state, so it closes the dialog.
        event.preventDefault()
        onClose()
      }}
      onClose={(event) => {
        // Browsers can close a dialog by themselves. Ignore the event if it has been reopened.
        if (!event.currentTarget.open) onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      onKeyDown={onKeyDown}
    >
      {children}
    </dialog>
  )
}

export function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="close-button" aria-label="Close" onClick={onClick}>
      <Icon name="close" />
    </button>
  )
}
