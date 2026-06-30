import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { SectionHeader } from '../components/ui/SectionHeader'
import { ArrowRight } from 'lucide-react'

const categories = [
  {
    emoji: '🛒',
    title: 'Kirana Stores',
    desc: 'Manage daily sales, track FMCG inventory, and maintain customer credit books effortlessly.',
    features: ['Fast billing', 'Loose item support', 'Customer khata'],
  },
  {
    emoji: '💊',
    title: 'Medical & Pharma',
    desc: 'Track batch numbers, expiry dates, and generate medicine bills with GST automatically.',
    features: ['Batch tracking', 'Expiry alerts', 'HSN codes'],
  },
  {
    emoji: '🔧',
    title: 'Hardware Stores',
    desc: 'Manage bulk items, generate quotations, and track materials across multiple projects.',
    features: ['Bulk quantities', 'Quotations', 'Unit conversion'],
  },
  {
    emoji: '👕',
    title: 'Garment Shops',
    desc: 'Handle size & colour variants, seasonal stock, and manage wholesale/retail pricing.',
    features: ['Size variants', 'Wholesale pricing', 'Season stock'],
  },
  {
    emoji: '🏭',
    title: 'Distributors',
    desc: 'Manage multiple parties, track outstanding payments, and generate consolidated reports.',
    features: ['Party ledger', 'Outstanding tracker', 'Bulk bills'],
  },
  {
    emoji: '📱',
    title: 'Electronics Shops',
    desc: 'Track serial numbers, manage warranties, and handle high-value item billing with ease.',
    features: ['Serial tracking', 'Warranty mgmt', 'High-value bills'],
  },
]

export function BusinessCategories() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section ref={ref} className="py-20 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="Built For Your Business"
            title="Works for Every Type"
            titleHighlight="of Shop"
            subtitle="Whether you run a small kirana or a large distribution business, MyHisaabKitab adapts to how you work."
          />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-[#FF8A00]/30 hover:shadow-lg transition-all duration-300"
            >
              <p className="text-4xl mb-4">{cat.emoji}</p>
              <h3 className="text-lg font-bold text-[#0D1B2A] mb-2">{cat.title}</h3>
              <p className="text-[#6B7280] text-sm leading-relaxed mb-4">{cat.desc}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {cat.features.map(f => (
                  <span key={f} className="text-xs bg-[#F5F7FA] text-[#0D1B2A] font-medium px-2.5 py-1 rounded-lg border border-gray-100">
                    {f}
                  </span>
                ))}
              </div>
              <button className="flex items-center gap-1.5 text-sm font-semibold text-[#FF8A00] group-hover:gap-2.5 transition-all duration-200">
                Learn more <ArrowRight size={14} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
