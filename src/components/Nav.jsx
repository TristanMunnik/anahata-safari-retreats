import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks, site } from '../data/content.js'
import CtaButton from './ui/CtaButton.jsx'
import ResponsiveImage from './ui/ResponsiveImage.jsx'

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return

    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return
      setIsOpen(false)
      // Focus would otherwise be lost inside the now-hidden menu.
      menuButtonRef.current?.focus()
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
    // Solid cream (no transparency) so it exactly matches the script logo's own background.
    <header className="sticky top-0 z-50 border-b border-bark/10 bg-cream">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-linen focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <nav aria-label="Main" className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:h-24">
        {/* The logo image is the link's only content, so its alt text ("Anahata Safari Retreats") names the link. */}
        <a href="#top" className="shrink-0" onClick={closeMenu}>
          <ResponsiveImage image={site.scriptLogo} sizes="(min-width: 1024px) 137px, 120px" className="h-14 w-auto lg:h-16" />
        </a>

        <ul className="hidden items-center gap-4 lg:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} className="whitespace-nowrap text-sm font-medium text-stone transition-colors hover:text-clay">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Visibility lives on a wrapper: CtaButton always sets inline-flex, which would override `hidden`. */}
        <div className="hidden shrink-0 xl:block">
          <CtaButton />
        </div>

        <button
          ref={menuButtonRef}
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

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!isOpen}
        className="border-t border-bark/10 bg-cream px-4 pb-6 lg:hidden"
      >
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
      </nav>
    </header>
  )
}
