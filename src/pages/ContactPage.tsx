import { motion } from 'framer-motion'
import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, MessageSquare, ArrowRight, Check } from 'lucide-react'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'

const channels = [
  { icon: MessageSquare, title: 'WhatsApp Support', desc: 'Fastest response. Chat with our team directly.', action: 'Chat Now', color: 'bg-green-50 text-green-600', badge: 'Avg. reply: 5 min' },
  { icon: Phone, title: 'Call Us', desc: 'Talk to a real person, Monday–Saturday, 9am–7pm.', action: '+91 99999 99999', color: 'bg-blue-50 text-blue-600', badge: 'Mon–Sat, 9am–7pm' },
  { icon: Mail, title: 'Email Us', desc: 'For detailed queries, billing, or partnership requests.', action: 'support@myhisabkitab.in', color: 'bg-orange-50 text-[#FF8A00]', badge: 'Reply in 24 hrs' },
]

export function ContactPage() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', subject: '', message: '' })
  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }))

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-24">
        {/* Hero */}
        <section className="py-16 bg-gradient-to-br from-[#F5F7FA] to-orange-50 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-xl mx-auto px-4">
            <p className="text-[#FF8A00] text-xs font-bold uppercase tracking-widest mb-3">Get In Touch</p>
            <h1 className="text-4xl md:text-5xl font-bold text-[#0D1B2A] mb-3">We're here to help</h1>
            <p className="text-[#6B7280] text-lg">Real humans. Real support. In Hindi or English.</p>
          </motion.div>
        </section>

        {/* Channels */}
        <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
            {channels.map((c, i) => (
              <motion.div key={c.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4, boxShadow: '0 16px 40px rgba(0,0,0,0.08)' }}
                className="bg-white rounded-2xl p-6 border border-gray-100 text-center transition-all duration-300">
                <div className={`w-12 h-12 rounded-xl ${c.color} flex items-center justify-center mx-auto mb-4`}>
                  <c.icon size={22} />
                </div>
                <span className="text-xs font-bold bg-green-100 text-green-700 px-2.5 py-0.5 rounded-full mb-3 inline-block">{c.badge}</span>
                <h3 className="text-lg font-bold text-[#0D1B2A] mb-1.5">{c.title}</h3>
                <p className="text-[#6B7280] text-sm mb-4">{c.desc}</p>
                <a href="#" className="text-[#FF8A00] font-semibold text-sm hover:underline flex items-center justify-center gap-1">{c.action} <ArrowRight size={14} /></a>
              </motion.div>
            ))}
          </div>

          {/* Form + Info */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Form */}
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 className="text-2xl font-bold text-[#0D1B2A] mb-6">Send us a message</h2>
              {sent ? (
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-12 bg-green-50 rounded-2xl border border-green-100">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check size={28} className="text-green-500" strokeWidth={2.5} />
                  </div>
                  <h3 className="text-xl font-bold text-[#0D1B2A] mb-2">Message sent!</h3>
                  <p className="text-[#6B7280] text-sm">We'll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <form className="space-y-4" onSubmit={e => { e.preventDefault(); setSent(true) }}>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-[#0D1B2A] mb-1.5">Name</label>
                      <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="Your name" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF8A00] focus:ring-2 focus:ring-[#FF8A00]/20 outline-none text-sm text-[#0D1B2A] transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#0D1B2A] mb-1.5">Phone</label>
                      <input value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+91 98765..." className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF8A00] focus:ring-2 focus:ring-[#FF8A00]/20 outline-none text-sm text-[#0D1B2A] transition-all" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0D1B2A] mb-1.5">Subject</label>
                    <select value={form.subject} onChange={e => set('subject', e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF8A00] focus:ring-2 focus:ring-[#FF8A00]/20 outline-none text-sm text-[#0D1B2A] transition-all bg-white">
                      <option value="">Select a topic</option>
                      <option>Technical Support</option>
                      <option>Billing & Payments</option>
                      <option>Partnership / Reseller</option>
                      <option>Feature Request</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0D1B2A] mb-1.5">Message</label>
                    <textarea value={form.message} onChange={e => set('message', e.target.value)} rows={5} placeholder="Tell us how we can help..." className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#FF8A00] focus:ring-2 focus:ring-[#FF8A00]/20 outline-none text-sm text-[#0D1B2A] transition-all resize-none" />
                  </div>
                  <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }} type="submit" className="w-full bg-[#FF8A00] text-white font-bold py-4 rounded-xl hover:bg-[#e67a00] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-orange-200">
                    Send Message <ArrowRight size={18} />
                  </motion.button>
                </form>
              )}
            </motion.div>

            {/* Info */}
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="space-y-6">
              <div className="bg-[#0D1B2A] rounded-2xl p-7 text-white">
                <h3 className="text-lg font-bold mb-5">Contact Information</h3>
                {[
                  { icon: Phone, text: '+91 99999 99999', sub: 'Mon–Sat, 9am–7pm IST' },
                  { icon: Mail, text: 'support@myhisabkitab.in', sub: 'We reply within 24 hours' },
                  { icon: MapPin, text: 'Jaipur, Rajasthan, India', sub: 'Registered office' },
                  { icon: Clock, text: 'Mon–Sat: 9am–7pm', sub: 'Sun: Closed' },
                ].map(item => (
                  <div key={item.text} className="flex items-start gap-4 mb-5 last:mb-0">
                    <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <item.icon size={16} className="text-[#FF8A00]" />
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">{item.text}</p>
                      <p className="text-gray-400 text-xs mt-0.5">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-orange-50 rounded-2xl p-6 border border-orange-100">
                <p className="text-[#FF8A00] font-bold text-sm mb-2">🚀 Fastest Way to Get Help</p>
                <p className="text-[#0D1B2A] text-sm leading-relaxed">For urgent issues, WhatsApp us directly. Our team typically responds within 5 minutes during business hours.</p>
                <a href="https://wa.me/919999999999" className="inline-flex items-center gap-2 mt-4 bg-green-500 text-white font-semibold text-sm px-4 py-2.5 rounded-xl hover:bg-green-600 transition-colors">
                  <MessageSquare size={16} /> Open WhatsApp
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  )
}
