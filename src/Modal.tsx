import { useEffect, useId, useRef } from 'react'
import type { KeyboardEventHandler, ReactNode } from 'react'
import { X } from 'lucide-react'

export default function Modal({ title, children, onClose, className = '', onKeyDown }: {
  title: string
  children: ReactNode
  onClose: () => void
  className?: string
  onKeyDown?: KeyboardEventHandler<HTMLDialogElement>
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()

  useEffect(() => {
    const dialog = ref.current!
    const originalOverflow = document.body.style.overflow
    const opener = document.activeElement
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = originalOverflow
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true })
    }
  }, [])

  return <dialog ref={ref} className={'modal ' + className} aria-labelledby={id}
    onCancel={event => { event.preventDefault(); onClose() }}
    onKeyDown={onKeyDown}
    onClick={event => {
      if (event.target === event.currentTarget) {
        const bounds = event.currentTarget.getBoundingClientRect()
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose()
      }
    }}>
    <div className="modal-header">
      <h2 id={id}>{title}</h2>
      <button type="button" className="icon" onClick={onClose} aria-label="Close dialog"><X /></button>
    </div>
    {children}
  </dialog>
}