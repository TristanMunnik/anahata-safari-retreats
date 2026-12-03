import { contact, navLinks, site } from '../data/content.js'
import InstagramIcon from './ui/InstagramIcon.jsx'
import ResponsiveImage from './ui/ResponsiveImage.jsx'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-bark px-4 py-14 text-sand sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        <div>
          <p className="flex items-center gap-3 font-serif text-2xl font-semibold">
            <ResponsiveImage image={site.logo} sizes="64px" className="size-16 rounded-full" />
            {site.name}
          </p>
          <a
            href={contact.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex size-11 items-center justify-center rounded-full ring-1 ring-sand/30 hover:bg-sand/10"
            aria-label="Anahata Safari Retreats on Instagram (opens in a new tab)"
          >
            <InstagramIcon className="size-5" />
          </a>
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="hover:text-ochre">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="space-y-2 text-sm">
          <li>
            <a href={`mailto:${contact.email}`} className="break-all hover:text-ochre">
              {contact.email}
            </a>
          </li>
          <li>
            <a href={contact.phone.href} className="hover:text-ochre">
              {contact.phone.display}
            </a>
          </li>
        </ul>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-2 border-t border-sand/15 pt-6 text-xs text-sand/80 sm:flex-row sm:justify-between">
        <p>
          © {year} {site.name}. All rights reserved.
        </p>
        <a href={site.privacyPolicyUrl} className="hover:text-ochre">
          Privacy Policy
        </a>
      </div>
    </footer>
  )
}
