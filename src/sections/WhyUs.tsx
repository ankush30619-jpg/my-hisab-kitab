import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Clock, IndianRupee, HeartHandshake, Zap, ShieldCheck, Headphones } from 'lucide-react'
import { SectionHeader } from '../components/ui/SectionHeader'

const reasons = [
  {
    icon: Clock,
    title: 'Save 2+ Hours Daily',
    desc: 'What takes 2 hours with a paper register takes 5 minutes with MyHisaabKitab. More time for your customers.',
    stat: '2 hrs saved/day',
    color: 'from-orange-500 to-orange-400',
    bg: 'bg-orange-50',
    iconColor: 'text-orange-500',
  },
  {
    icon: IndianRupee,
    title: 'Zero Hidden Charges',
    desc: '₹499/month. That\'s it. No per-bill fees, no add-ons, no surprises. Cancel anytime.',
    stat: '₹499/month flat',
    color: 'from-green-500 to-emerald-400',
    bg: 'bg-green-50',
    iconColor: 'text-green-500',
  },
  {
    icon: HeartHandshake,
    title: 'Built for Indian Shops',
    desc: 'GST, HSN codes, Hindi language, WhatsApp sharing — everything designed specifically for Indian business owners.',
    stat: '100% India-first',
    color: 'from-blue-500 to-blue-400',
    bg: 'bg-blue-50',
    iconColor: 'text-blue-500',
  },
  {
    icon: Zap,
    title: 'Setup in 5 Minutes',
    desc: 'Add your shop name, products, and start billing. No training, no technician, no long onboarding.',
    stat: '5 min setup',
    color: 'from-purple-500 to-purple-400',
    bg: 'bg-purple-50',
    iconColor: 'text-purple-500',
  },
  {
    icon: ShieldCheck,
    title: 'Your Data is 100% Safe',
    desc: 'Encrypted, backed up daily, and stored securely. Even if your phone breaks, your data is safe.',
    stat: 'Bank-grade security',
    color: 'from-teal-500 to-teal-400',
    bg: 'bg-teal-50',
    iconColor: 'text-teal-500',
  },
  {
    icon: Headphones,
    title: 'Support in Hindi & English',
    desc: 'Call, WhatsApp, or chat with our team. Real humans who understand your business — in your language.',
    stat: 'Mon–Sat, 9am–7pm',
    color: 'from-rose-500 to-rose-400',
    bg: 'bg-rose-50',
    iconColor: 'text-rose-500',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } },
}

export function WhyUs() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section ref={ref} className="py-14 md:py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-50 via-white to-white pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="Why MyHisaabKitab"
            title="6 Reasons Shops"
            titleHighlight="Choose Us"
            subtitle="Over 10,000 shop owners switched from paper registers and competitor apps. Here's why they stay."
          />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reasons.map((r) => (
            <motion.div
              key={r.title}
              variants={cardVariants}
              whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
              className="group bg-white rounded-2xl p-6 border border-gray-100 cursor-default transition-colors duration-300 hover:border-orange-100"
            >
              <div className={`w-12 h-12 rounded-xl ${r.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <r.icon size={22} className={r.iconColor} />
              </div>

              <div className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-gradient-to-r ${r.color} text-white mb-3`}>
                {r.stat}
              </div>

              <h3 className="text-lg font-bold text-[#0D1B2A] mb-2 group-hover:text-[#FF8A00] transition-colors duration-200">{r.title}</h3>
              <p className="text-[#6B7280] text-sm leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
