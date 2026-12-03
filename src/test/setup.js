import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

afterEach(() => {
  cleanup()
})

// jsdom has <dialog> but not showModal() or close(). This stand-in copies the browser behavior the
// tests rely on: opening sets `open`, close() fires a "close" event, and Escape closes an open modal.
// Real browser behavior (inert background, focus trapping) is checked manually.
if (!HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.open = true
    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return
      document.removeEventListener('keydown', closeOnEscape)
      this.close()
    }
    document.addEventListener('keydown', closeOnEscape)
  }

  HTMLDialogElement.prototype.close = function close() {
    if (!this.open) return
    this.open = false
    this.dispatchEvent(new Event('close'))
  }
}
