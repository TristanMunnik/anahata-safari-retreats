import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

afterEach(() => {
  cleanup()
})

// jsdom has <dialog> but not showModal() or close(). This stand-in copies the browser behavior the
// tests rely on: opening sets `open`, close() fires a "close" event, and Escape closes an open modal.
// Real browser behavior (inert background, focus trapping) is checked manually.
// The Escape listener is removed whenever the dialog closes (by any route), so none leak between tests.
if (!HTMLDialogElement.prototype.showModal) {
  const escapeListeners = new WeakMap()

  HTMLDialogElement.prototype.showModal = function showModal() {
    this.open = true
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') this.close()
    }
    escapeListeners.set(this, closeOnEscape)
    document.addEventListener('keydown', closeOnEscape)
  }

  HTMLDialogElement.prototype.close = function close() {
    if (!this.open) return
    this.open = false
    document.removeEventListener('keydown', escapeListeners.get(this))
    escapeListeners.delete(this)
    this.dispatchEvent(new Event('close'))
  }
}
