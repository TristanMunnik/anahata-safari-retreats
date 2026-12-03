import { useRef, useState } from 'react'
import { nextIndex, previousIndex } from '../utils/slides.js'

// Minimum horizontal finger movement (in px) that counts as a swipe rather than a tap.
const SWIPE_THRESHOLD = 50

// State and controls for a slider: the current slide, next/previous/goTo, and touch swipe handlers
// to spread onto the slider element. Slides only change when the visitor acts (there's no autoplay).
// `visited` lists every slide shown so far, so a slider can skip downloading images nobody has seen yet.
export function useSlides(count) {
  const [current, setCurrent] = useState(0)
  const [visited, setVisited] = useState(() => new Set([0]))
  const touchStart = useRef(null)

  const show = (index) => {
    setCurrent(index)
    setVisited((seen) => (seen.has(index) ? seen : new Set(seen).add(index)))
  }

  const next = () => show(nextIndex(current, count))
  const previous = () => show(previousIndex(current, count))
  const goTo = (index) => show(index)

  const swipeHandlers = {
    onTouchStart: (event) => {
      // Ignore pinch-zoom and other multi-finger gestures.
      if (event.touches.length !== 1) {
        touchStart.current = null
        return
      }
      touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }
    },
    onTouchEnd: (event) => {
      if (touchStart.current === null) return
      const dx = event.changedTouches[0].clientX - touchStart.current.x
      const dy = event.changedTouches[0].clientY - touchStart.current.y
      touchStart.current = null
      // Only a mostly-sideways movement is a swipe. A scroll that drifts sideways is not.
      if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) <= Math.abs(dy)) return
      if (dx < 0) next()
      else previous()
    },
  }

  return { current, visited, next, previous, goTo, swipeHandlers }
}
