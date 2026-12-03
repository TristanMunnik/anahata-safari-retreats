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
  const touchStartX = useRef(null)

  const show = (index) => {
    setCurrent(index)
    setVisited((seen) => (seen.has(index) ? seen : new Set(seen).add(index)))
  }

  const next = () => show(nextIndex(current, count))
  const previous = () => show(previousIndex(current, count))
  const goTo = (index) => show(index)

  const swipeHandlers = {
    onTouchStart: (event) => {
      touchStartX.current = event.touches[0].clientX
    },
    onTouchEnd: (event) => {
      if (touchStartX.current === null) return
      const distance = event.changedTouches[0].clientX - touchStartX.current
      touchStartX.current = null
      if (distance <= -SWIPE_THRESHOLD) next()
      else if (distance >= SWIPE_THRESHOLD) previous()
    },
  }

  return { current, visited, next, previous, goTo, swipeHandlers }
}
