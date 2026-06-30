import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { FileText, Package, BookOpen, BarChart3, TrendingUp, Smartphone } from 'lucide-react'
import { SectionHeader } from '../components/ui/SectionHeader'

const features = [
  {
    icon: FileText,
    title: 'Billing & Invoicing',
    desc: 'Create GST-compliant invoices in seconds. Print, share on WhatsApp, or email directly from the app.',
    color: 'bg-orange-50 text-[#FF8A00]',
    border: 'hover:border-orange-200',
  },
  {
    icon: Package,
    title: 'Inventory Management',
    desc: 'Track stock levels in real time. Get low-stock alerts before items run out. Never miss a sale.',
    color: 'bg-blue-50 text-blue-600',
    border: 'hover:border-blue-200',
  },
  {
    icon: BookOpen,
    title: 'Party Ledger (Khata)',
    desc: 'Maintain digital credit books for every customer and supplier. Share statements on WhatsApp instantly.',
    color: 'bg-green-50 text-green-600',
    border: 'hover:border-green-200',
  },
  {
    icon: BarChart3,
    title: 'GST Reports',
    desc: 'Auto-generate GSTR-1, GSTR-3B ready reports. File returns faster with zero errors.',
    color: 'bg-purple-50 text-purple-600',
    border: 'hover:border-purple-200',
  },
  {
    icon: TrendingUp,
    title: 'Business Analytics',
    desc: 'See your best-selling products, daily/monthly sales trends, and profit insights at a glance.',
    color: 'bg-rose-50 text-rose-600',
    border: 'hover:border-rose-200',
  },
  {
    icon: Smartphone,
    title: 'Multi-Device Sync',
    desc: 'Access your business data from phone, tablet, or computer. Everything syncs in real time.',
    color: 'bg-teal-50 text-teal-600',
    border: 'hover:border-teal-200',
  },
]

export function Features() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="features" ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="Everything You Need"
            title="One App. Complete"
            titleHighlight="Business Control."
            subtitle="Everything a shop owner needs — billing, inventory, khata, GST, and analytics — all in one simple app."
          />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`group bg-white rounded-2xl p-6 border border-gray-100 ${f.border} hover:shadow-lg transition-all duration-300 cursor-default`}
            >
              <div className={`w-12 h-12 rounded-xl ${f.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                <f.icon size={22} />
              </div>
              <h3 className="text-lg font-bold text-[#0D1B2A] mb-2">{f.title}</h3>
              <p className="text-[#6B7280] text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
