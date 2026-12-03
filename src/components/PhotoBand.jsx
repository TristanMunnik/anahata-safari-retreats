import { photoBand } from '../data/content.js'
import ResponsiveImage from './ui/ResponsiveImage.jsx'

// A full-width photo strip that breaks up the text-heavy middle of the page. No text sits on it, so the
// photo carries its own descriptive alt text.
export default function PhotoBand() {
  return (
    <div className="h-[45svh] min-h-64">
      <ResponsiveImage image={photoBand.image} sizes="100vw" className="size-full object-cover" />
    </div>
  )
}
