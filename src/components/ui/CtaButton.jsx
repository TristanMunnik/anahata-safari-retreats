import { site } from '../../data/content.js'

const variants = {
  primary: 'bg-clay text-linen hover:bg-clay-dark',
  light: 'bg-linen text-clay-dark hover:bg-sand',
}

// The site's single call to action. It opens the Calendly discovery-call page in a new tab.
export default function CtaButton({ variant = 'primary', className = '' }) {
  return (
    <a
      href={site.calendlyUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 items-center justify-center rounded-sm px-7 py-3 text-base font-medium transition-colors ${variants[variant]} ${className}`}
    >
      {site.ctaLabel}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
