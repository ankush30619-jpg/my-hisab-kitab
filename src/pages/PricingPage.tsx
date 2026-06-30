import { motion } from 'framer-motion'
import { useState } from 'react'
import { useInView } from 'react-intersection-observer'
import { Check, X, Zap, ArrowRight, HelpCircle } from 'lucide-react'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { SectionHeader } from '../components/ui/SectionHeader'
import { Button } from '../components/ui/Button'

const plans = [
  {
    name: 'Starter',
    monthly: 0,
    annual: 0,
    desc: 'Perfect to try out. No credit card needed.',
    cta: 'Start Free',
    href: '/signup',
    highlight: false,
    tag: null,
    features: {
      'Billing & Invoicing': '50 bills/month',
      'Inventory': 'Up to 50 products',
      'Party Ledger': '10 parties',
      'GST Reports': false,
      'WhatsApp Sharing': true,
      'Analytics Dashboard': false,
      'Multi-Device Access': false,
      'Staff Login': false,
      'Priority Support': false,
      'Custom Invoice Template': false,
      'Data Export': false,
      'API Access': false,
    },
  },
  {
    name: 'Pro',
    monthly: 499,
    annual: 333,
    desc: 'Everything a growing shop needs.',
    cta: 'Start Free Trial',
    href: '/signup',
    highlight: true,
    tag: 'Most Popular',
    features: {
      'Billing & Invoicing': 'Unlimited',
      'Inventory': 'Unlimited products',
      'Party Ledger': 'Unlimited parties',
      'GST Reports': true,
      'WhatsApp Sharing': true,
      'Analytics Dashboard': true,
      'Multi-Device Access': '3 devices',
      'Staff Login': '2 staff',
      'Priority Support': 'WhatsApp',
      'Custom Invoice Template': true,
      'Data Export': true,
      'API Access': false,
    },
  },
  {
    name: 'Business',
    monthly: 999,
    annual: 699,
    desc: 'For distributors and multi-branch businesses.',
    cta: 'Contact Sales',
    href: '/contact',
    highlight: false,
    tag: null,
    features: {
      'Billing & Invoicing': 'Unlimited',
      'Inventory': 'Unlimited + Variants',
      'Party Ledger': 'Unlimited parties',
      'GST Reports': true,
      'WhatsApp Sharing': true,
      'Analytics Dashboard': 'Advanced',
      'Multi-Device Access': 'Unlimited',
      'Staff Login': 'Unlimited',
      'Priority Support': 'Phone + WhatsApp',
      'Custom Invoice Template': true,
      'Data Export': true,
      'API Access': true,
    },
  },
]

const featureKeys = Object.keys(plans[0].features)

function FeatureCell({ val }: { val: boolean | string }) {
  if (val === true) return <Check size={18} className="text-green-500 mx-auto" strokeWidth={2.5} />
  if (val === false) return <X size={18} className="text-gray-300 mx-auto" strokeWidth={2} />
  return <span className="text-sm font-medium text-[#0D1B2A] text-center block">{val}</span>
}

export function PricingPage() {
  const [annual, setAnnual] = useState(false)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-24">
        {/* Hero */}
        <section className="py-16 bg-gradient-to-br from-[#F5F7FA] to-orange-50 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-2xl mx-auto px-4">
            <span className="inline-flex items-center gap-2 bg-orange-100 text-[#FF8A00] text-xs font-bold px-3 py-1.5 rounded-full mb-5">
              <Zap size={12} fill="#FF8A00" /> Transparent Pricing — No Hidden Charges
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-[#0D1B2A] mb-4">Simple plans for every shop</h1>
            <p className="text-[#6B7280] text-lg mb-8">Start free, upgrade when you need more. Cancel anytime.</p>

            {/* Toggle */}
            <div className="inline-flex items-center gap-3 bg-white rounded-xl p-1.5 border border-gray-200 shadow-sm">
              <button onClick={() => setAnnual(false)} className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${!annual ? 'bg-[#0D1B2A] text-white' : 'text-[#6B7280]'}`}>Monthly</button>
              <button onClick={() => setAnnual(true)} className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${annual ? 'bg-[#0D1B2A] text-white' : 'text-[#6B7280]'}`}>
                Annual <span className="text-[#FF8A00] ml-1">-33%</span>
              </button>
            </div>
          </motion.div>
        </section>

        {/* Plans */}
        <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {plans.map((plan, i) => (
              <motion.div key={plan.name} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`rounded-2xl p-7 border-2 relative ${plan.highlight ? 'bg-[#0D1B2A] border-[#FF8A00] shadow-2xl' : 'bg-white border-gray-200'}`}>
                {plan.tag && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-[#FF8A00] text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1"><Zap size={10} fill="white" />{plan.tag}</span>
                  </div>
                )}
                <p className={`text-sm font-semibold mb-1 ${plan.highlight ? 'text-[#FF8A00]' : 'text-[#6B7280]'}`}>{plan.name}</p>
                <div className="flex items-end gap-1 mb-1">
                  <span className={`text-4xl font-bold ${plan.highlight ? 'text-white' : 'text-[#0D1B2A]'}`}>
                    {annual && plan.annual > 0 ? `₹${plan.annual}` : plan.monthly === 0 ? 'Free' : `₹${plan.monthly}`}
                  </span>
                  {plan.monthly > 0 && <span className={`text-sm mb-1.5 ${plan.highlight ? 'text-gray-400' : 'text-[#6B7280]'}`}>/mo</span>}
                </div>
                {annual && plan.annual > 0 && <p className="text-xs text-green-400 mb-2">billed annually</p>}
                <p className={`text-sm mb-6 ${plan.highlight ? 'text-gray-400' : 'text-[#6B7280]'}`}>{plan.desc}</p>
                <Button href={plan.href} variant={plan.highlight ? 'outline' : 'primary'} className="w-full justify-center mb-6">
                  {plan.cta} <ArrowRight size={16} />
                </Button>
                <ul className="space-y-2.5">
                  {Object.entries(plan.features).map(([k, v]) => (
                    <li key={k} className="flex items-start gap-2.5 text-sm">
                      {v === false ? <X size={14} className="flex-shrink-0 mt-0.5 text-gray-400" /> : <Check size={14} className={`flex-shrink-0 mt-0.5 ${plan.highlight ? 'text-[#FF8A00]' : 'text-green-500'}`} />}
                      <span className={plan.highlight ? 'text-gray-300' : v === false ? 'text-gray-400 line-through' : 'text-[#0D1B2A]'}>
                        {k}{typeof v === 'string' ? ` — ${v}` : ''}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Comparison table */}
          <div ref={ref}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
              <SectionHeader eyebrow="Full Comparison" title="Everything side" titleHighlight="by side" />
            </motion.div>
            <div className="overflow-x-auto rounded-2xl border border-gray-100 shadow-sm">
              <table className="w-full text-sm">
                <thead className="bg-[#F5F7FA]">
                  <tr>
                    <th className="text-left p-4 font-semibold text-[#0D1B2A] min-w-[180px]">Feature</th>
                    {plans.map(p => (
                      <th key={p.name} className={`p-4 text-center font-bold min-w-[130px] ${p.highlight ? 'text-[#FF8A00] bg-orange-50' : 'text-[#6B7280]'}`}>{p.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {featureKeys.map((fk, i) => (
                    <tr key={fk} className={`border-t border-gray-50 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}>
                      <td className="p-4 font-medium text-[#0D1B2A] flex items-center gap-1.5">{fk} <HelpCircle size={12} className="text-gray-300" /></td>
                      {plans.map(p => (
                        <td key={p.name} className={`p-4 text-center ${p.highlight ? 'bg-orange-50/40' : ''}`}>
                          <FeatureCell val={p.features[fk as keyof typeof p.features]} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* FAQ */}
          <div className="mt-16 text-center">
            <p className="text-[#6B7280] text-sm">Questions about pricing? <a href="/contact" className="text-[#FF8A00] font-semibold hover:underline">Chat with us →</a></p>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  )
}
