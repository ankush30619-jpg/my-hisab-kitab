import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { Check, X, Minus } from 'lucide-react'
import { SectionHeader } from '../components/ui/SectionHeader'

const features = [
  'Free Trial (No Credit Card)',
  'GST-Ready Billing',
  'Inventory Management',
  'Party Ledger (Khata)',
  'Works Offline',
  'WhatsApp Bill Sharing',
  'Multi-Device Sync',
  'Hindi Language Support',
  'Business Analytics',
  '24/7 Customer Support',
  'All-in-One (No Add-ons)',
  'Made for Indian SMBs',
]

type Status = 'yes' | 'no' | 'partial'

const competitors: { name: string; highlight?: boolean; data: Status[] }[] = [
  {
    name: 'MyHisaabKitab',
    highlight: true,
    data: ['yes', 'yes', 'yes', 'yes', 'yes', 'yes', 'yes', 'yes', 'yes', 'yes', 'yes', 'yes'],
  },
  {
    name: 'Vyapar',
    data: ['no', 'yes', 'yes', 'yes', 'yes', 'partial', 'yes', 'partial', 'partial', 'partial', 'no', 'yes'],
  },
  {
    name: 'Khatabook',
    data: ['yes', 'partial', 'no', 'yes', 'yes', 'yes', 'yes', 'yes', 'no', 'partial', 'no', 'yes'],
  },
]

const StatusIcon = ({ status }: { status: Status }) => {
  if (status === 'yes') return <Check size={16} className="text-green-500 mx-auto" strokeWidth={2.5} />
  if (status === 'no') return <X size={16} className="text-red-400 mx-auto" strokeWidth={2.5} />
  return <Minus size={16} className="text-yellow-500 mx-auto" strokeWidth={2.5} />
}

export function Comparison() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="Why MyHisaabKitab"
            title="See How We Compare"
            titleHighlight="to Others"
            subtitle="We built the most complete, affordable, and easy-to-use solution specifically for Indian shop owners."
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="overflow-x-auto rounded-2xl border border-gray-100 shadow-sm"
        >
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F5F7FA]">
                <th className="text-left p-4 font-semibold text-[#0D1B2A] min-w-[180px]">Feature</th>
                {competitors.map(c => (
                  <th key={c.name} className={`p-4 text-center font-bold min-w-[120px] ${c.highlight ? 'text-[#FF8A00] bg-orange-50' : 'text-[#6B7280]'}`}>
                    {c.highlight && (
                      <span className="block text-xs bg-[#FF8A00] text-white rounded-full px-2 py-0.5 mb-1 mx-auto w-fit">
                        Best Choice
                      </span>
                    )}
                    {c.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {features.map((feature, i) => (
                <tr key={feature} className={`border-t border-gray-50 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}>
                  <td className="p-4 font-medium text-[#0D1B2A]">{feature}</td>
                  {competitors.map(c => (
                    <td key={c.name} className={`p-4 text-center ${c.highlight ? 'bg-orange-50/50' : ''}`}>
                      <StatusIcon status={c.data[i]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center text-xs text-[#6B7280] mt-4"
        >
          Based on publicly available information. Last updated June 2024.
        </motion.p>
      </div>
    </section>
  )
}
