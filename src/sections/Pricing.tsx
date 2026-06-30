import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { Check, ArrowRight, Zap } from 'lucide-react'
import { SectionHeader } from '../components/ui/SectionHeader'
import { Button } from '../components/ui/Button'

const plans = [
  {
    name: 'Free Trial',
    price: '₹0',
    duration: '14 days',
    desc: 'Try everything free. No credit card. No commitment.',
    cta: 'Start Free Trial',
    ctaVariant: 'ghost' as const,
    features: [
      'Unlimited Bills',
      'Inventory Management',
      'Party Ledger (Khata)',
      'GST Reports',
      'WhatsApp Sharing',
      'Email Support',
    ],
    tag: null,
  },
  {
    name: 'Pro',
    price: '₹499',
    duration: 'per month',
    desc: 'Everything you need to run your shop professionally.',
    cta: 'Get Started — Free Trial First',
    ctaVariant: 'outline' as const,
    features: [
      'Everything in Free Trial',
      'Unlimited Parties & Products',
      'Multi-Device Access',
      'Advanced Analytics',
      'Priority Support (WhatsApp)',
      'Data Backup & Export',
      'Custom Invoice Templates',
      'Staff Login Access',
    ],
    tag: 'Most Popular',
    highlight: true,
  },
]

export function Pricing() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="pricing" ref={ref} className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="Simple Pricing"
            title="Transparent Pricing,"
            titleHighlight="No Surprises"
            subtitle="Start for free. Upgrade when you're ready. Cancel anytime. No hidden charges."
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`rounded-2xl p-8 border-2 relative ${
                plan.highlight
                  ? 'bg-[#0D1B2A] border-[#FF8A00] shadow-2xl shadow-navy/20'
                  : 'bg-[#F5F7FA] border-gray-200'
              }`}
            >
              {plan.tag && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 bg-[#FF8A00] text-white text-xs font-bold px-3 py-1 rounded-full">
                    <Zap size={10} fill="white" /> {plan.tag}
                  </span>
                </div>
              )}

              <p className={`text-sm font-semibold mb-1 ${plan.highlight ? 'text-[#FF8A00]' : 'text-[#6B7280]'}`}>
                {plan.name}
              </p>
              <div className="flex items-end gap-1.5 mb-1">
                <span className={`text-4xl font-bold ${plan.highlight ? 'text-white' : 'text-[#0D1B2A]'}`}>{plan.price}</span>
                <span className={`text-sm mb-1.5 ${plan.highlight ? 'text-gray-400' : 'text-[#6B7280]'}`}>/{plan.duration}</span>
              </div>
              <p className={`text-sm mb-6 ${plan.highlight ? 'text-gray-400' : 'text-[#6B7280]'}`}>{plan.desc}</p>

              <ul className="flex flex-col gap-3 mb-8">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check size={16} className={`flex-shrink-0 mt-0.5 ${plan.highlight ? 'text-[#FF8A00]' : 'text-green-500'}`} strokeWidth={2.5} />
                    <span className={plan.highlight ? 'text-gray-300' : 'text-[#0D1B2A]'}>{f}</span>
                  </li>
                ))}
              </ul>

              <Button href="/signup" variant={plan.ctaVariant} className="w-full justify-center">
                {plan.cta} <ArrowRight size={16} />
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center text-sm text-[#6B7280] mt-6"
        >
          Annual plan available at ₹3,999/year — save ₹2,000. GST applicable. Cancel anytime.
        </motion.p>
      </div>
    </section>
  )
}
