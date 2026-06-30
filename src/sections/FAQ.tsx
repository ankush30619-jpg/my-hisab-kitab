import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { SectionHeader } from '../components/ui/SectionHeader'

const faqs = [
  {
    q: 'Do I need internet to use MyHisaabKitab?',
    a: 'No! MyHisaabKitab works completely offline. You can create bills, update stock, and record transactions without an internet connection. Everything syncs automatically when you come back online.',
  },
  {
    q: 'Is it really free? What\'s the catch?',
    a: 'The 14-day free trial gives you access to everything — no credit card needed, no hidden charges. After 14 days, you can choose to continue with our ₹499/month Pro plan or stop. No pressure, no auto-charge.',
  },
  {
    q: 'Is my business data safe?',
    a: 'Absolutely. Your data is encrypted and backed up automatically every day. We use the same security standards as banks. You can also export all your data anytime — it\'s always yours.',
  },
  {
    q: 'I don\'t know accounting. Can I still use it?',
    a: 'MyHisaabKitab is designed for shop owners, not accountants. If you can use WhatsApp, you can use MyHisaabKitab. No accounting knowledge needed — the app handles all calculations automatically.',
  },
  {
    q: 'Does it support GST billing?',
    a: 'Yes! MyHisaabKitab automatically calculates GST and generates GST-compliant invoices. It also helps you prepare GSTR-1 and GSTR-3B reports, making tax filing much faster.',
  },
  {
    q: 'Can I use it on multiple devices?',
    a: 'Yes, with the Pro plan you can access your account from your phone, your staff\'s phone, a tablet, or a computer. All data syncs in real time across all devices.',
  },
]

function FAQItem({ faq, index }: { faq: { q: string; a: string }; index: number }) {
  const [open, setOpen] = useState(false)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="border border-gray-100 rounded-xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-[#F5F7FA] transition-colors duration-200 group"
      >
        <span className="font-semibold text-[#0D1B2A] text-sm pr-4">{faq.q}</span>
        <ChevronDown
          size={18}
          className={`flex-shrink-0 text-[#6B7280] group-hover:text-[#FF8A00] transition-all duration-200 ${open ? 'rotate-180 text-[#FF8A00]' : ''}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 bg-white">
          <p className="text-[#6B7280] text-sm leading-relaxed">{faq.a}</p>
        </div>
      )}
    </motion.div>
  )
}

export function FAQ() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section ref={ref} className="py-20 bg-[#F5F7FA]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="Got Questions?"
            title="Frequently Asked"
            titleHighlight="Questions"
            subtitle="Everything you need to know before getting started."
          />
        </motion.div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
