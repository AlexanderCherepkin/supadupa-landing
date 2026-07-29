import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Image } from './Image'

interface BeforeAfterItem {
  before: string
  after: string
  caption?: string
}

interface CaseBeforeAfterProps {
  items: BeforeAfterItem[]
}

export function CaseBeforeAfter({ items }: CaseBeforeAfterProps) {
  const [active, setActive] = useState(0)
  const current = items[active]

  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-2 gap-4 md:gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden aspect-[4/3] group"
        >
          <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-pill bg-white/90 text-supa-green text-xs font-bold uppercase tracking-wider">
            Before
          </span>
          <Image
            src={current.before}
            alt="Before"
            loading="lazy"
            decoding="async"
            sizes="(min-width: 768px) 50vw, 100vw"
            objectFit="cover"
            aspectRatio="4 / 3"
            className="w-full h-full"
            blurPlaceholder
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative rounded-3xl overflow-hidden aspect-[4/3] group"
        >
          <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-pill bg-supa-green text-supa-lime text-xs font-bold uppercase tracking-wider">
            After
          </span>
          <Image
            src={current.after}
            alt="After"
            loading="lazy"
            decoding="async"
            sizes="(min-width: 768px) 50vw, 100vw"
            objectFit="cover"
            aspectRatio="4 / 3"
            className="w-full h-full"
            blurPlaceholder
          />
        </motion.div>
      </div>

      {current.caption && (
        <AnimatePresence mode="wait">
          <motion.p
            key={current.caption}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-center text-lg text-supa-text"
          >
            {current.caption}
          </motion.p>
        </AnimatePresence>
      )}

      {items.length > 1 && (
        <div className="flex items-center justify-center gap-2">
          {items.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActive(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                active === index ? 'bg-supa-green' : 'bg-supa-grey'
              }`}
              aria-label={`Show before and after ${index + 1}`}
            />
          ))}
          <button
            type="button"
            onClick={() => setActive((a) => (a + 1) % items.length)}
            className="ml-2 inline-flex items-center gap-1 text-supa-green font-semibold text-sm hover:text-supa-brown transition-colors"
          >
            Next
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  )
}
