import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'

const categories = [
  { emoji: '🛒', label: 'Kirana Stores' },
  { emoji: '💊', label: 'Medical Shops' },
  { emoji: '🔧', label: 'Hardware Stores' },
  { emoji: '👕', label: 'Garment Shops' },
  { emoji: '📱', label: 'Electronics' },
  { emoji: '🏭', label: 'Distributors' },
  { emoji: '🏪', label: 'Wholesalers' },
  { emoji: '🍎', label: 'Fruit & Veg' },
  { emoji: '🥛', label: 'Dairy Shops' },
  { emoji: '📚', label: 'Stationery' },
]

export function TrustedBy() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section ref={ref} className="py-14 bg-white border-y border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center text-sm font-semibold text-[#6B7280] uppercase tracking-widest mb-8"
        >
          Trusted by 10,000+ businesses across India
        </motion.p>

        <div className="flex flex-wrap justify-center gap-3 md:gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex items-center gap-2.5 bg-[#F5F7FA] hover:bg-orange-50 hover:border-orange-200 border border-transparent rounded-xl px-4 py-2.5 transition-all duration-200 cursor-default group"
            >
              <span className="text-xl">{cat.emoji}</span>
              <span className="text-sm font-semibold text-[#0D1B2A] group-hover:text-[#FF8A00] transition-colors">{cat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
