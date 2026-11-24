import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks, site } from '../data/content.js'
import CtaButton from './ui/CtaButton.jsx'

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    // Close the mobile menu if the screen grows to the desktop layout.
    const desktop = window.matchMedia?.('(min-width: 1024px)')
    const closeOnDesktop = (event) => {
      if (event.matches) setIsOpen(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    desktop?.addEventListener('change', closeOnDesktop)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      desktop?.removeEventListener('change', closeOnDesktop)
    }
  }, [isOpen])

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-bark/10 bg-sand/95 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-linen focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:h-20">
        <a href="#top" className="font-serif text-2xl font-semibold text-bark" onClick={closeMenu}>
          {site.name}
        </a>

        <ul className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} className="text-sm font-medium text-stone transition-colors hover:text-clay">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <CtaButton className="hidden xl:inline-flex" />

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full text-bark hover:bg-linen lg:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          <span className="sr-only">{isOpen ? 'Close menu' : 'Open menu'}</span>
        </button>
      </nav>

      <div id="mobile-menu" hidden={!isOpen} className="border-t border-bark/10 bg-sand px-4 pb-6 lg:hidden">
        <ul className="flex flex-col py-2">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={closeMenu}
                className="block py-3 text-lg font-medium text-bark hover:text-clay"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <CtaButton className="w-full" />
      </div>
    </header>
  )
}
