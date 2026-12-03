import { X } from 'lucide-react'
import CtaButton from './ui/CtaButton.jsx'
import ResponsiveImage from './ui/ResponsiveImage.jsx'

// Full details for one destination, shown in a native <dialog> opened with showModal().
// The browser then handles the hard accessibility parts: the page behind becomes inert, focus stays
// inside, and Escape closes it. The parent passes `ref` so its "Explore" button can open it.
export default function DestinationDialog({ destination, ref, onClose }) {
  const headingId = `${destination.id}-dialog-heading`

  // Close only when the click is outside the dialog box (on the dimmed backdrop). Checking the click
  // position, not just event.target, means clicking the dialog's scrollbar, or dragging a text
  // selection out of the dialog, doesn't close it by accident. Keyboard "clicks" (Enter or Space on a
  // button) report 0,0 and their target is never the dialog itself, so they're ignored too.
  const closeOnBackdropClick = (event) => {
    const dialog = event.currentTarget
    if (event.target !== dialog) return
    const box = dialog.getBoundingClientRect()
    const outside =
      event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom
    if (outside) dialog.close()
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby={headingId}
      onClose={onClose}
      onClick={closeOnBackdropClick}
      className="no-scrollbar m-auto max-h-[90svh] w-[min(100%-2rem,48rem)] overflow-y-auto rounded-md bg-linen p-0 text-bark shadow-2xl backdrop:bg-bark/70"
    >
      <div className="relative">
        <ResponsiveImage
          image={destination.image}
          sizes="(min-width: 800px) 768px, 100vw"
          className="aspect-2/1 w-full object-cover"
        />
        <button
          type="button"
          onClick={(event) => event.currentTarget.closest('dialog').close()}
          className="absolute right-3 top-3 inline-flex size-11 items-center justify-center rounded-full bg-linen/90 text-bark hover:bg-linen"
        >
          <X className="size-5" aria-hidden="true" />
          <span className="sr-only">Close</span>
        </button>

        <div className="space-y-8 p-6 sm:p-10">
          <div>
            <h2 id={headingId} className="text-4xl font-semibold md:text-5xl">
              {destination.name}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-stone">{destination.description}</p>
          </div>

          <div>
            <h3 className="font-serif text-2xl font-semibold">Highlights</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-ochre">
              {destination.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>

          <dl className="grid gap-8 border-t border-bark/15 pt-8 md:grid-cols-2">
            <div>
              <dt className="font-serif text-2xl font-semibold">Best time to travel</dt>
              <dd className="mt-2 leading-relaxed text-stone">{destination.bestTime}</dd>
            </div>
            <div>
              <dt className="font-serif text-2xl font-semibold">Suggested trip length</dt>
              <dd className="mt-2 leading-relaxed text-stone">{destination.tripLength}</dd>
            </div>
          </dl>

          <CtaButton />
        </div>
      </div>
    </dialog>
  )
}
