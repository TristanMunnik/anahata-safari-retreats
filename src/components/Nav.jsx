import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks, site } from '../data/content.js'
import { DARK_TEXT_FROM, FADE_PORTION, MAX_BLUR_PX, navSolidity } from '../utils/navProgress.js'
import CtaButton from './ui/CtaButton.jsx'
import ResponsiveImage from './ui/ResponsiveImage.jsx'

// How far the visitor has scrolled through the hero, read straight from the page and re-read on scroll and
// resize. useSyncExternalStore is React's built-in way to subscribe to something outside React, like this.
function subscribeToScroll(onChange) {
  window.addEventListener('scroll', onChange, { passive: true })
  window.addEventListener('resize', onChange)
  return () => {
    window.removeEventListener('scroll', onChange)
    window.removeEventListener('resize', onChange)
  }
}
// The header's fixed height, from the --header-height CSS variable (e.g. '10.5rem'). Not the element's own height,
// which grows while the phone menu is open.
function headerHeightPx() {
  const root = document.documentElement
  const rem = parseFloat(getComputedStyle(root).fontSize) || 16
  const height = parseFloat(getComputedStyle(root).getPropertyValue('--header-height'))
  return Number.isNaN(height) ? 0 : height * rem
}
function readSolidity() {
  const hero = document.getElementById('top')
  if (!hero) return 1
  const scrolled = -hero.getBoundingClientRect().top
  return navSolidity(scrolled, (hero.offsetHeight - headerHeightPx()) * FADE_PORTION)
}

// Layout (the same size at all times, fixed to the top so it can sit over the hero photo):
// - Phones: one 5rem bar with the logo and a menu button.
// - Desktop (lg+): a 7rem centered logo row plus a 3.5rem links row.
// These heights must match --header-height in index.css.
// At the very top it's transparent with a white logo and links. As soon as the visitor scrolls, the cream
// background fades in, what's behind the nav blurs, and the logos cross-fade, reaching fully solid over the first
// part of the hero (FADE_PORTION). The links switch to dark halfway, once the background is light enough for dark text. The open phone
// menu is always fully solid.
export default function Nav() {
  const [isOpen, setIsOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const scrollSolidity = useSyncExternalStore(subscribeToScroll, readSolidity, () => 0)
  const solidity = isOpen ? 1 : scrollSolidity
  const darkText = solidity >= DARK_TEXT_FROM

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
  const linkColor = darkText ? 'text-stone hover:text-clay' : 'text-linen hover:text-sand'
  const percent = `${solidity * 100}%`

  return (
    // The background and border follow the scroll directly (no transition), so the fade tracks the visitor's
    // scrolling. color-mix blends the cream theme color with transparent by the solidity percentage.
    <header
      id="site-header"
      data-solidity={solidity}
      className="fixed inset-x-0 top-0 z-50 border-b"
      style={{
        backgroundColor: `color-mix(in srgb, var(--color-cream) ${percent}, transparent)`,
        borderColor: `color-mix(in srgb, var(--color-bark) ${solidity * 10}%, transparent)`,
        backdropFilter: `blur(${solidity * MAX_BLUR_PX}px)`,
        WebkitBackdropFilter: `blur(${solidity * MAX_BLUR_PX}px)`,
      }}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-linen focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-28 lg:justify-center">
        {/* Both logo versions are stacked and cross-faded, so the switch never flashes blank. Only the white one
            carries the alt text, so the link is named "Anahata Safari Retreats" exactly once. */}
        <a href="#top" onClick={closeMenu} className="relative block">
          <ResponsiveImage
            image={site.scriptLogos.light}
            sizes="(min-width: 1024px) 206px, 137px"
            className="h-16 w-auto lg:h-24"
            style={{ opacity: 1 - solidity }}
          />
          <ResponsiveImage
            image={{ ...site.scriptLogos.dark, alt: '' }}
            sizes="(min-width: 1024px) 206px, 137px"
            className="absolute inset-0 h-16 w-auto lg:h-24"
            style={{ opacity: solidity }}
          />
        </a>

        <button
          ref={menuButtonRef}
          type="button"
          className={`inline-flex size-11 items-center justify-center rounded-full transition-colors lg:hidden ${darkText ? 'text-bark hover:bg-linen' : 'text-linen hover:bg-linen/15'}`}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          <span className="sr-only">{isOpen ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>

      <nav aria-label="Main" className="hidden h-14 lg:block">
        <ul className="mx-auto flex h-full max-w-7xl items-center justify-center gap-10 px-6">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} className={`whitespace-nowrap text-base font-medium transition-colors ${linkColor}`}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Scrolls within the screen, so on short screens (a phone held sideways) every link and the CTA stay reachable. */}
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!isOpen}
        className="no-scrollbar max-h-[calc(100svh-var(--header-height))] overflow-y-auto overscroll-contain border-t border-bark/10 px-4 pb-6 lg:hidden"
      >
        <ul className="flex flex-col py-2">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} onClick={closeMenu} className="block py-3 text-lg font-medium text-bark hover:text-clay">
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
