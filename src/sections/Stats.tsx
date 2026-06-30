import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const stats = [
  { value: 10000, suffix: '+', label: 'Active Shops', emoji: '🏪' },
  { value: 500, prefix: '₹', suffix: 'Cr+', label: 'Transactions Processed', emoji: '💰' },
  { value: 4.8, suffix: '★', label: 'Average Rating', emoji: '⭐', decimal: true },
  { value: 98, suffix: '%', label: 'Uptime Guaranteed', emoji: '🛡️' },
]

function CountUp({ target, duration = 2000, decimal = false }: { target: number; duration?: number; decimal?: boolean }) {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView({ triggerOnce: true })

  useEffect(() => {
    if (!inView) return
    const start = Date.now()
    const timer = setInterval(() => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(decimal ? parseFloat((eased * target).toFixed(1)) : Math.floor(eased * target))
      if (progress === 1) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target, duration, decimal])

  return <span ref={ref}>{count}</span>
}

export function Stats() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section ref={ref} className="py-16 bg-[#0D1B2A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <p className="text-3xl mb-2">{stat.emoji}</p>
              <p className="text-2xl md:text-4xl font-bold text-white mb-1">
                {stat.prefix}
                <CountUp target={stat.value} decimal={stat.decimal} />
                {stat.suffix}
              </p>
              <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
