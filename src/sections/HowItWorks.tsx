import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { SectionHeader } from '../components/ui/SectionHeader'

const steps = [
  {
    number: '01',
    emoji: '🏪',
    title: 'Set Up Your Shop',
    desc: 'Add your business name, products with prices, and your customer list. Takes less than 5 minutes.',
    detail: 'No accountant needed. No training required. Just fill in your shop details and you\'re ready.',
  },
  {
    number: '02',
    emoji: '🧾',
    title: 'Create Bills in Seconds',
    desc: 'Select products, add quantities, and your GST bill is ready. Share on WhatsApp with one tap.',
    detail: 'Works on any smartphone. Even works without internet — syncs when you\'re back online.',
  },
  {
    number: '03',
    emoji: '📊',
    title: 'Track Everything Automatically',
    desc: 'Stock updates automatically. Khata entries are recorded. Reports generate themselves.',
    detail: 'Your business runs itself on paper — you focus on selling, we handle the records.',
  },
]

export function HowItWorks() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="how-it-works" ref={ref} className="py-20 bg-[#0D1B2A] relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF8A00]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="How It Works"
            title="Up & Running in"
            titleHighlight="3 Simple Steps"
            subtitle="MyHisaabKitab is designed for shop owners, not accountants. Start using it today — no setup fee, no complexity."
            dark
          />
          {/* Override subtitle color for dark bg */}
        </motion.div>

        <style>{`.how-subtitle p { color: #9ca3af !important; }`}</style>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-16 left-[16.67%] right-[16.67%] h-0.5 bg-gradient-to-r from-[#FF8A00]/30 via-[#FF8A00] to-[#FF8A00]/30 z-0" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.18 }}
              className="relative z-10 text-center"
            >
              {/* Step number circle */}
              <div className="w-14 h-14 bg-[#FF8A00] rounded-full flex items-center justify-center mx-auto mb-5 text-white font-bold text-lg shadow-lg shadow-orange-900/30">
                {step.number}
              </div>

              {/* Card */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors duration-300">
                <p className="text-4xl mb-4">{step.emoji}</p>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-3">{step.desc}</p>
                <p className="text-gray-500 text-xs leading-relaxed border-t border-white/10 pt-3">{step.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
