import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks, site } from '../data/content.js'
import { DARK_TEXT_FROM, MAX_BLUR_PX, navSolidity } from '../utils/navProgress.js'
import CtaButton from './ui/CtaButton.jsx'
import ResponsiveImage from './ui/ResponsiveImage.jsx'

// The header's fixed height, from the --header-height CSS variable (e.g. '10.5rem'). Not the element's own height,
// which grows while the phone menu is open.
function headerHeightPx() {
  const root = document.documentElement
  const rem = parseFloat(getComputedStyle(root).fontSize) || 16
  const height = parseFloat(getComputedStyle(root).getPropertyValue('--header-height'))
  return Number.isNaN(height) ? 0 : height * rem
}

// How far to scroll before the nav is fully solid: until the hero headline's top edge reaches the nav's bottom
// edge. Measured from the real layout, so it's right at every screen size (on a short screen the headline sits
// just under the nav, so the fade is quick). Cached, so each scroll only reads window.scrollY.
let fadeDistance = null
function measureFadeDistance() {
  const hero = document.getElementById('top')
  const heading = document.getElementById('hero-heading')
  if (!hero || !heading) {
    fadeDistance = 0
    return
  }
  const headingOffset = heading.getBoundingClientRect().top - hero.getBoundingClientRect().top
  fadeDistance = headingOffset - headerHeightPx()
}

// useSyncExternalStore is React's built-in way to subscribe to something outside React, like scroll position.
// The layout is re-measured when it can change: on resize, after the page loads and when web fonts arrive.
function subscribeToScroll(onChange) {
  const remeasure = () => {
    measureFadeDistance()
    onChange()
  }
  measureFadeDistance()
  window.addEventListener('scroll', onChange, { passive: true })
  window.addEventListener('resize', remeasure)
  window.addEventListener('load', remeasure)
  document.fonts?.addEventListener('loadingdone', remeasure)
  return () => {
    window.removeEventListener('scroll', onChange)
    window.removeEventListener('resize', remeasure)
    window.removeEventListener('load', remeasure)
    document.fonts?.removeEventListener('loadingdone', remeasure)
  }
}
function readSolidity() {
  if (!document.getElementById('top')) return 1
  if (fadeDistance === null) measureFadeDistance()
  return navSolidity(window.scrollY, fadeDistance)
}

// Layout (the same size at all times, fixed to the top so it can sit over the hero photo):
// - Phones: one 5rem bar with the logo and a menu button.
// - Desktop (lg+): a 7rem centered logo row plus a 3.5rem links row.
// These heights must match --header-height in index.css.
// At the very top it's transparent with a white logo and links. As soon as the visitor scrolls, the tan nav colour
// background fades in, what's behind the nav blurs and the logos cross-fade. It's fully solid by the time the
// hero headline reaches it. The links stay white (with a soft shadow) until the background is solid enough for
// dark text to pass contrast (DARK_TEXT_FROM). The open phone menu is always fully solid.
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
  // While white, the links and icon get a soft dark shadow, so they stay legible as the nav colour comes in behind them.
  const linkColor = darkText ? 'text-bark hover:text-clay-dark' : 'text-linen text-shadow-sm text-shadow-bark/60 hover:text-sand'
  const percent = `${solidity * 100}%`
  // No filter at all until scrolling starts: even blur(0px) makes the browser keep an extra compositing layer.
  const blur = solidity > 0 ? `blur(${solidity * MAX_BLUR_PX}px)` : undefined

  return (
    // The background and border follow the scroll directly (no transition), so the fade tracks the visitor's
    // scrolling. color-mix blends the nav color (--color-nav in index.css) with transparent by the solidity percentage.
    <header
      id="site-header"
      data-solidity={solidity}
      className="fixed inset-x-0 top-0 z-50 border-b"
      style={{
        backgroundColor: `color-mix(in srgb, var(--color-nav) ${percent}, transparent)`,
        borderColor: `color-mix(in srgb, var(--color-bark) ${solidity * 10}%, transparent)`,
        backdropFilter: blur,
        WebkitBackdropFilter: blur,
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
          className={`inline-flex size-11 items-center justify-center rounded-full transition-colors lg:hidden ${darkText ? 'text-bark hover:bg-linen' : 'text-linen drop-shadow-sm drop-shadow-bark/60 hover:bg-linen/15'}`}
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
              <a href={`#${link.id}`} onClick={closeMenu} className="block py-3 text-lg font-medium text-bark hover:text-clay-dark">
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
