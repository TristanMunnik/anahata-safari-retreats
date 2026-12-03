import { ChevronLeft, ChevronRight } from 'lucide-react'

const tones = {
  // On photos or dark backgrounds.
  dark: {
    button: 'border-linen/60 text-linen hover:bg-linen/15',
    dot: 'bg-linen/45',
    activeDot: 'bg-linen',
  },
  light: {
    button: 'border-bark/30 text-bark hover:bg-bark/5',
    dot: 'bg-bark/30',
    activeDot: 'bg-bark',
  },
}

// Previous/next buttons and one dot per slide. Each dot is a 44px button (a comfortable touch target)
// with a small visible dot inside. `itemLabel` names what's being shown, e.g. "photo" or "testimonial".
export default function SlideControls({ count, current, itemLabel, onPrevious, onNext, onGoTo, tone = 'dark' }) {
  const colors = tones[tone]
  const arrowClasses = `inline-flex size-11 items-center justify-center rounded-full border transition-colors ${colors.button}`

  return (
    <div className="flex items-center gap-2">
      <button type="button" onClick={onPrevious} className={arrowClasses}>
        <ChevronLeft className="size-5" aria-hidden="true" />
        <span className="sr-only">Previous {itemLabel}</span>
      </button>

      <div className="flex">
        {Array.from({ length: count }, (_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => onGoTo(index)}
            aria-label={`Show ${itemLabel} ${index + 1} of ${count}`}
            aria-current={index === current ? 'true' : undefined}
            className="group inline-flex size-11 items-center justify-center"
          >
            <span
              className={`block h-2 rounded-full transition-all ${index === current ? `w-6 ${colors.activeDot}` : `w-2 ${colors.dot} group-hover:w-3`}`}
              aria-hidden="true"
            />
          </button>
        ))}
      </div>

      <button type="button" onClick={onNext} className={arrowClasses}>
        <ChevronRight className="size-5" aria-hidden="true" />
        <span className="sr-only">Next {itemLabel}</span>
      </button>
    </div>
  )
}
