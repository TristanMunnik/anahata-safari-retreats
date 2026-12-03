// Renders one of the optimised photos from public/images (see scripts/optimize-images.js).
// The browser picks the smallest width in `srcSet` that fits the space described by `sizes`.
// `width` and `height` let it reserve space before the image loads, so the layout doesn't jump.
export default function ResponsiveImage({ image, sizes, priority = false, className = '', style }) {
  const largest = Math.max(...image.widths)

  return (
    <img
      src={`/images/${image.name}-${largest}.webp`}
      srcSet={image.widths.map((w) => `/images/${image.name}-${w}.webp ${w}w`).join(', ')}
      sizes={sizes}
      alt={image.alt}
      width={image.width}
      height={image.height}
      // The first image on screen loads right away. The rest wait until the user scrolls near them.
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={className}
      style={style}
    />
  )
}
