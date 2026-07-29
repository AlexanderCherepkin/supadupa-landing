import { useState, useMemo, useSyncExternalStore } from 'react'
import manifest from '../../public/images/manifest.json'

type Manifest = Record<
  string,
  {
    webp: Record<string, string>
    avif: Record<string, string>
    blur?: string
    width: number
    height: number
  }
>

const imageManifest: Manifest = manifest

interface ImageProps {
  src: string
  alt: string
  className?: string
  loading?: 'eager' | 'lazy'
  decoding?: 'async' | 'sync' | 'auto'
  fetchPriority?: 'high' | 'low' | 'auto'
  sizes?: string
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down'
  aspectRatio?: string
  blurPlaceholder?: boolean
}

export function Image({
  src,
  alt,
  className = '',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  objectFit,
  aspectRatio,
  blurPlaceholder = true,
}: ImageProps) {
  const [loaded, setLoaded] = useState(false)
  const name = useMemo(() => {
    const clean = src.replace(/^\/images\//, '').replace(/\.(jpe?g|png|webp|avif)$/i, '')
    return clean
  }, [src])

  const isMobile = useSyncExternalStore(
    (callback) => {
      if (typeof window === 'undefined') return () => {}
      const mq = window.matchMedia('(max-width: 640px)')
      const listener = () => callback()
      mq.addEventListener('change', listener)
      return () => mq.removeEventListener('change', listener)
    },
    () => (typeof window !== 'undefined' ? window.matchMedia('(max-width: 640px)').matches : false),
    () => false
  )

  const entry = imageManifest[name]

  if (!entry) {
    // Fallback to original image when no manifest entry exists.
    return (
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        className={className}
        style={{ objectFit, aspectRatio }}
      />
    )
  }

  const widths = Object.keys(entry.webp)
    .map(Number)
    .sort((a, b) => a - b)

  // On narrow mobile only advertise the smallest available variant to avoid
  // downloading a large source when the screen is small.
  const chosenWidths = isMobile ? widths.filter((w) => w <= 600) : widths
  const effectiveWidths = chosenWidths.length > 0 ? chosenWidths : widths

  const webpSrcSet = effectiveWidths
    .map((w) => `${entry.webp[w]} ${w}w`)
    .join(', ')
  const avifSrcSet = Object.keys(entry.avif).length
    ? effectiveWidths
        .map((w) => `${entry.avif[w]} ${w}w`)
        .join(', ')
    : undefined

  const defaultWidth = effectiveWidths[0] || widths[0]
  const largestWebp = entry.webp[widths[widths.length - 1]]

  const wrapperStyle: React.CSSProperties = {
    position: 'relative',
    overflow: 'hidden',
    aspectRatio: aspectRatio || (entry.width && entry.height ? `${entry.width} / ${entry.height}` : undefined),
  }

  const imgStyle: React.CSSProperties = {
    objectFit,
    opacity: loaded ? 1 : 0,
    transition: 'opacity 0.5s ease-in-out',
  }

  const blurStyle: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit,
    opacity: loaded ? 0 : 1,
    transition: 'opacity 0.5s ease-in-out',
    filter: 'blur(12px)',
    transform: 'scale(1.05)',
    pointerEvents: 'none',
  }

  return (
    <span style={wrapperStyle} className={`inline-block ${className}`}>
      {blurPlaceholder && entry.blur && (
        <img
          src={entry.blur}
          alt=""
          aria-hidden="true"
          style={blurStyle}
        />
      )}
      <picture>
        {avifSrcSet && <source srcSet={avifSrcSet} sizes={sizes} type="image/avif" />}
        <source srcSet={webpSrcSet} sizes={sizes} type="image/webp" />
        <img
          src={entry.webp[defaultWidth] || largestWebp}
          alt={alt}
          loading={loading}
          decoding={decoding}
          fetchPriority={fetchPriority}
          sizes={sizes}
          srcSet={webpSrcSet}
          width={entry.width}
          height={entry.height}
          onLoad={() => setLoaded(true)}
          className="w-full h-full"
          style={imgStyle}
        />
      </picture>
    </span>
  )
}
