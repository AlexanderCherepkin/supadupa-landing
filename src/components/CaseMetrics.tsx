import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import type { CaseMetric } from '../data/cases'

interface CaseMetricsProps {
  metrics: CaseMetric[]
}

export function CaseMetrics({ metrics }: CaseMetricsProps) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {metrics.map((metric, index) => {
        const isPositive = metric.change === 'positive'
        const isNegative = metric.change === 'negative'
        const Icon = isPositive ? TrendingUp : isNegative ? TrendingDown : Minus
        return (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white rounded-2xl p-6 md:p-8 border border-supa-grey"
          >
            <div className="flex items-center gap-2 mb-3">
              <span
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-pill text-xs font-bold uppercase tracking-wider ${
                  isPositive
                    ? 'bg-supa-green text-supa-lime'
                    : isNegative
                      ? 'bg-red-100 text-red-700'
                      : 'bg-supa-lime text-supa-green'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {metric.value}
              </span>
            </div>
            <p className="text-supa-text font-medium mb-1">{metric.label}</p>
            {metric.context && (
              <p className="text-xs text-supa-text/70">{metric.context}</p>
            )}
          </motion.div>
        )
      })}
    </div>
  )
}
