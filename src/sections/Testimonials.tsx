import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { SectionHeader } from '../components/ui/SectionHeader'

const testimonials = [
  {
    name: 'Ramesh Gupta',
    role: 'Kirana Store Owner',
    location: 'Jaipur, Rajasthan',
    avatar: 'R',
    color: 'bg-orange-500',
    stars: 5,
    quote: 'Pehle roz 2 ghante bill likhne mein jaate the. Ab 5 minute mein sab ho jaata hai. Stock bhi track hota hai. MyHisaabKitab meri dukaan ka sabse bada fayda hai.',
    english: 'Used to spend 2 hours daily writing bills. Now it takes 5 minutes. Stock is tracked too. MyHisaabKitab is the biggest benefit to my shop.',
  },
  {
    name: 'Priya Sharma',
    role: 'Medical Store Owner',
    location: 'Pune, Maharashtra',
    avatar: 'P',
    color: 'bg-blue-500',
    stars: 5,
    quote: 'Expiry date tracking ne meri bohot zyada help ki. Pehle medicine expire ho jaati thi, ab alerts aate hain. GST filing bhi asaan ho gayi. Highly recommend!',
    english: 'Expiry date tracking helped me a lot. Earlier medicines would expire, now I get alerts. GST filing has become easy too.',
  },
  {
    name: 'Sukhwinder Singh',
    role: 'Hardware Distributor',
    location: 'Ludhiana, Punjab',
    avatar: 'S',
    color: 'bg-green-600',
    stars: 5,
    quote: 'Party ledger feature best hai. 50+ parties ka hisaab ek jagah hai. WhatsApp pe statement bhejne ki feature se customers bhi khush hain. Bahut achha software hai.',
    english: 'Party ledger feature is the best. 50+ party accounts in one place. Customers are happy with the WhatsApp statement sharing too.',
  },
]

export function Testimonials() {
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
            eyebrow="Customer Stories"
            title="Loved by Shop Owners"
            titleHighlight="Across India"
            subtitle="Real stories from real business owners who transformed how they run their shops."
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-shadow duration-300 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <Star key={j} size={14} className="fill-[#FF8A00] text-[#FF8A00]" />
                ))}
              </div>

              {/* Quote icon */}
              <Quote size={24} className="text-[#FF8A00]/30 mb-3" />

              {/* Hindi quote */}
              <p className="text-[#0D1B2A] text-sm leading-relaxed font-medium mb-2 flex-1">"{t.quote}"</p>

              {/* English translation */}
              <p className="text-[#6B7280] text-xs leading-relaxed italic mb-5">({t.english})</p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0D1B2A]">{t.name}</p>
                  <p className="text-xs text-[#6B7280]">{t.role} · {t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Rating summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-10 text-center"
        >
          <div className="inline-flex items-center gap-2 bg-white rounded-xl px-6 py-3 border border-gray-100 shadow-sm">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} className="fill-[#FF8A00] text-[#FF8A00]" />
              ))}
            </div>
            <span className="font-bold text-[#0D1B2A]">4.8/5</span>
            <span className="text-[#6B7280] text-sm">from 2,400+ reviews</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
