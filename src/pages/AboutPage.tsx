import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Target, Heart, Lightbulb, Users } from 'lucide-react'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { Button } from '../components/ui/Button'

const values = [
  { icon: Target, title: 'Simplicity First', desc: 'We build for shop owners, not accountants. Every feature must be usable by someone with a Class 8 education and a smartphone.', color: 'bg-orange-50 text-[#FF8A00]' },
  { icon: Heart, title: 'Trust Above All', desc: 'Your business data is yours. We never sell it, never misuse it. Our business grows only when your business grows.', color: 'bg-red-50 text-red-500' },
  { icon: Lightbulb, title: 'Indian-First Design', desc: 'GST, Hindi, WhatsApp, offline mode, ₹ currency — every decision is made for the Indian shop owner, not copied from Western software.', color: 'bg-blue-50 text-blue-500' },
  { icon: Users, title: 'Community Driven', desc: 'We talk to 100+ shop owners every month. Our roadmap is their roadmap. Features come from real conversations, not boardroom guesses.', color: 'bg-green-50 text-green-500' },
]

const timeline = [
  { year: '2021', title: 'The Idea', desc: 'Founder Ankush Mehra visits his uncle\'s kirana store in Jaipur and watches him fill ledger pages for 2 hours after closing. The idea is born.' },
  { year: '2022', title: 'First Build', desc: 'A 3-person team builds the first version. 50 kirana stores in Jaipur pilot the app. Feedback: "Bhai, WhatsApp pe bill bhejo" — that became feature #1.' },
  { year: '2023', title: 'GST + Inventory', desc: 'GST billing and inventory tracking launch. 2,000 shops onboard. First ₹1 crore in transactions processed on the platform.' },
  { year: '2024', title: '10,000 Shops', desc: 'MyHisaabKitab crosses 10,000 active shops across 150+ cities. ₹500 crore in transactions. The mission continues.' },
]

export function AboutPage() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-24">

        {/* Hero */}
        <section className="py-20 bg-[#0D1B2A] relative overflow-hidden text-center">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#FF8A00/10_0%,_transparent_70%)] pointer-events-none" />
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl mx-auto px-4 relative z-10">
            <span className="text-[#FF8A00] text-xs font-bold uppercase tracking-widest mb-4 block">Our Story</span>
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-5">
              We built the app we wished<br /><span className="text-[#FF8A00]">our family's shop had.</span>
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed">
              MyHisaabKitab was born from a simple observation: millions of Indian shop owners are doing business the hardest possible way — paper registers, mental math, and trust-based credit — while powerful software exists but is too complex or too expensive for them.
            </p>
          </motion.div>
        </section>

        {/* Mission */}
        <section className="py-16 bg-[#F5F7FA]">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <p className="text-[#FF8A00] text-xs font-bold uppercase tracking-widest mb-3">Our Mission</p>
              <p className="text-3xl md:text-4xl font-bold text-[#0D1B2A] leading-tight">
                Give every Indian shop owner<br />the tools that big businesses take for granted.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
              <p className="text-[#FF8A00] text-xs font-bold uppercase tracking-widest mb-3">What We Stand For</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0D1B2A]">Our Values</h2>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((v, i) => (
                <motion.div key={v.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-2xl p-7 border border-gray-100 hover:shadow-lg transition-all duration-300">
                  <div className={`w-12 h-12 rounded-xl ${v.color} flex items-center justify-center mb-4`}>
                    <v.icon size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-[#0D1B2A] mb-2">{v.title}</h3>
                  <p className="text-[#6B7280] text-sm leading-relaxed">{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section ref={ref} className="py-20 bg-[#0D1B2A]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-12">
              <p className="text-[#FF8A00] text-xs font-bold uppercase tracking-widest mb-3">Our Journey</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white">From one kirana store to 10,000</h2>
            </motion.div>
            <div className="relative">
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-white/10" />
              {timeline.map((t, i) => (
                <motion.div key={t.year} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: i * 0.15 }}
                  className={`relative flex items-start gap-6 mb-10 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-[#FF8A00] rounded-full -translate-x-1/2 mt-1.5 border-2 border-[#0D1B2A]" />
                  <div className={`pl-16 md:pl-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-colors">
                      <span className="text-[#FF8A00] font-bold text-lg">{t.year}</span>
                      <h3 className="text-white font-bold text-lg mt-0.5 mb-2">{t.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{t.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 text-center bg-[#F5F7FA]">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-[#0D1B2A] mb-3">Join the movement</h2>
            <p className="text-[#6B7280] mb-7">Be part of the 10,000+ shops running smarter with MyHisaabKitab.</p>
            <Button href="/signup" size="lg">Start Your Free Trial</Button>
          </motion.div>
        </section>
      </div>
      <Footer />
    </div>
  )
}
