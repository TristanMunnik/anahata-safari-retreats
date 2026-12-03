import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks, site } from '../data/content.js'
import CtaButton from './ui/CtaButton.jsx'
import ResponsiveImage from './ui/ResponsiveImage.jsx'

// Layout:
// - Phones: one sticky bar with the logo and a menu button.
// - Desktop (lg+): the logo centered on its own row, which scrolls away, then a sticky row of links under it.
// The row heights here must match --header-height and --sticky-height in index.css.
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
    <>
      {/* Solid cream (no transparency) so it exactly matches the script logo's own background. */}
      <header className="sticky top-0 z-50 bg-cream lg:static">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-linen focus:px-4 focus:py-2"
        >
          Skip to content
        </a>

        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between border-b border-bark/10 px-4 sm:px-6 lg:h-28 lg:justify-center lg:border-b-0">
          {/* The logo image is the link's only content, so its alt text ("Anahata Safari Retreats") names the link. */}
          <a href="#top" onClick={closeMenu}>
            <ResponsiveImage
              image={site.scriptLogo}
              sizes="(min-width: 1024px) 171px, 120px"
              className="h-14 w-auto lg:h-20"
            />
          </a>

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
        </div>

        <nav
          id="mobile-menu"
          aria-label="Mobile"
          hidden={!isOpen}
          className="border-b border-bark/10 bg-cream px-4 pb-6 lg:hidden"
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

      {/* Desktop links: their own row under the logo, and the only part that stays stuck while scrolling. */}
      {/* h-14 includes the borders (border-box), so the row is exactly 3.5rem. */}
      <nav aria-label="Main" className="sticky top-0 z-50 hidden h-14 border-y border-bark/10 bg-cream lg:block">
        <ul className="mx-auto flex h-full max-w-7xl items-center justify-center gap-10 px-6">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className="whitespace-nowrap text-base font-medium text-stone transition-colors hover:text-clay"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
