import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { X, CheckCircle2, ArrowRight } from 'lucide-react'
import { SectionHeader } from '../components/ui/SectionHeader'

const pairs = [
  {
    problem: {
      icon: '📒',
      title: 'Paper registers & manual math',
      desc: 'Hours wasted writing bills by hand. One wrong calculation and you lose money silently.',
    },
    solution: {
      icon: '🧾',
      title: 'Digital billing in seconds',
      desc: 'Create GST invoices in under 30 seconds. Auto-calculations, no errors, ever.',
    },
  },
  {
    problem: {
      icon: '📦',
      title: 'No idea what\'s in stock',
      desc: 'You discover items are out of stock only when a customer asks. Lost sales every day.',
    },
    solution: {
      icon: '📊',
      title: 'Real-time inventory tracking',
      desc: 'Live stock levels, low-stock alerts, and automatic deductions on every sale.',
    },
  },
  {
    problem: {
      icon: '😤',
      title: 'Forgotten credit & party disputes',
      desc: 'Customers deny their dues. No record = no recovery. Relationships sour.',
    },
    solution: {
      icon: '📱',
      title: 'Digital Khata for every party',
      desc: 'Every credit, payment, and balance is recorded. Share statements on WhatsApp instantly.',
    },
  },
]

export function ProblemSolution() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section ref={ref} className="py-20 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="The Problem → Solution"
            title="Stop Running Your Shop"
            titleHighlight="the Old Way"
            subtitle="Paper registers, mental math, and forgotten credit are costing you time and money every single day."
          />
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:gap-8">
          {pairs.map((pair, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 items-stretch"
            >
              {/* Problem */}
              <div className="bg-white rounded-2xl p-6 border border-red-100 relative overflow-hidden">
                <div className="absolute top-3 right-3">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center">
                    <X size={12} className="text-red-500" />
                  </div>
                </div>
                <p className="text-3xl mb-3">{pair.problem.icon}</p>
                <p className="text-xs font-semibold text-red-500 uppercase tracking-wide mb-1">The Problem</p>
                <h3 className="text-lg font-bold text-[#0D1B2A] mb-2">{pair.problem.title}</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">{pair.problem.desc}</p>
              </div>

              {/* Arrow */}
              <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                <ArrowRight size={24} className="text-[#FF8A00]" />
              </div>

              {/* Solution */}
              <div className="bg-[#0D1B2A] rounded-2xl p-6 relative overflow-hidden">
                <div className="absolute top-3 right-3">
                  <div className="w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center">
                    <CheckCircle2 size={12} className="text-green-400" />
                  </div>
                </div>
                <p className="text-3xl mb-3">{pair.solution.icon}</p>
                <p className="text-xs font-semibold text-[#FF8A00] uppercase tracking-wide mb-1">The Solution</p>
                <h3 className="text-lg font-bold text-white mb-2">{pair.solution.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{pair.solution.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
