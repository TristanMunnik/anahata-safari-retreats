import { Mail, Phone } from 'lucide-react'
import { contact } from '../data/content.js'
import EnquiryForm from './EnquiryForm.jsx'
import CtaButton from './ui/CtaButton.jsx'
import InstagramIcon from './ui/InstagramIcon.jsx'
import Section from './ui/Section.jsx'

// Light text and icons, because this column sits on the darkened background photo. (Ochre would fall below
// contrast where a bright part of the photo shows through.) Hover is an underline, not a color change.
const linkClasses = 'flex min-h-11 items-center gap-3 text-linen underline-offset-4 hover:underline'

export default function Contact() {
  return (
    <Section id="contact" heading={contact.heading} tone="dark" background={contact.background} overlay="bark-strong">
      <div className="grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <h3 className="text-3xl font-semibold text-linen">{contact.subheading}</h3>
          <p className="mt-4 leading-relaxed text-sand">{contact.intro}</p>

          <div className="mt-8">
            <CtaButton />
          </div>

          <ul className="mt-8 space-y-2">
            <li>
              <a href={`mailto:${contact.email}`} className={`${linkClasses} break-all`}>
                <Mail className="size-5 shrink-0 text-sand" aria-hidden="true" />
                {contact.email}
              </a>
            </li>
            <li>
              <a href={contact.phone.href} className={linkClasses}>
                <Phone className="size-5 shrink-0 text-sand" aria-hidden="true" />
                {contact.phone.display}
              </a>
            </li>
            <li>
              <a href={contact.instagram.url} target="_blank" rel="noopener noreferrer" className={linkClasses}>
                <InstagramIcon className="size-5 shrink-0 text-sand" />
                <span>
                  <span className="sr-only">Instagram: </span>
                  {contact.instagram.handle}
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </a>
            </li>
          </ul>
        </div>

        {/* The form keeps a solid light card on top of the photo, so it's as easy to fill in as before. */}
        <div className="rounded-sm bg-sand p-6 text-bark shadow-2xl sm:p-10">
          <h3 className="mb-6 text-3xl font-semibold">{contact.formHeading}</h3>
          <EnquiryForm />
        </div>
      </div>
    </Section>
  )
}
