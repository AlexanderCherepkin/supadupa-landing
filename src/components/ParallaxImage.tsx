import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Image } from './Image'

interface ParallaxImageProps {
  src: string
  alt: string
  className?: string
  speed?: number // positive = moves up slower (parallax), negative = faster
  aspectRatio?: string
  objectFit?: 'cover' | 'contain'
  sizes?: string
  priority?: boolean
}

export function ParallaxImage({
  src,
  alt,
  className = '',
  speed = 0.15,
  aspectRatio = '16 / 10',
  objectFit = 'cover',
  sizes,
  priority = false,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [`${speed * -100}%`, `${speed * 100}%`])

  return (
    <div
      ref={ref}
      className={`overflow-hidden ${className}`}
      style={{ aspectRatio }}
    >
      <motion.div
        className="w-full h-full"
        style={prefersReducedMotion ? undefined : { y }}
      >
        <Image
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          sizes={sizes}
          objectFit={objectFit}
          aspectRatio={aspectRatio}
          className="w-full h-full"
          blurPlaceholder
        />
      </motion.div>
    </div>
  )
}
