import { motion } from 'framer-motion'
import { ArrowRight, Play, ShieldCheck, Wifi, FileCheck } from 'lucide-react'
import { Button } from '../components/ui/Button'

const trustBadges = [
  { icon: ShieldCheck, text: '10,000+ Shops Trust Us' },
  { icon: FileCheck, text: 'GST Ready' },
  { icon: Wifi, text: 'Works Offline' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.6 } }),
}

const mockStats = [
  { label: 'Sales Today', value: '₹24,580', color: 'text-green-500' },
  { label: 'Bills Created', value: '47', color: 'text-[#FF8A00]' },
  { label: 'Stock Alerts', value: '3', color: 'text-red-400' },
  { label: 'Pending Khata', value: '₹8,200', color: 'text-blue-400' },
]

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-[#F5F7FA] via-white to-orange-50 pt-20 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-100 rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-50 rounded-full blur-3xl opacity-40 translate-y-1/2 -translate-x-1/4 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — copy */}
          <div>
            <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible">
              <span className="inline-flex items-center gap-2 bg-orange-100 text-[#FF8A00] text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
                <span className="w-2 h-2 bg-[#FF8A00] rounded-full animate-pulse" />
                Free Trial — No Credit Card Required
              </span>
            </motion.div>

            <motion.h1
              custom={1} variants={fadeUp} initial="hidden" animate="visible"
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#0D1B2A] leading-tight mb-6"
            >
              Run Your Entire{' '}
              <span className="text-[#FF8A00] relative">
                Shop
                <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 200 8" fill="none">
                  <path d="M0 6C50 2 150 2 200 6" stroke="#FF8A00" strokeWidth="3" strokeLinecap="round" opacity="0.4"/>
                </svg>
              </span>
              {' '}from One App
            </motion.h1>

            <motion.p custom={2} variants={fadeUp} initial="hidden" animate="visible"
              className="text-lg text-[#6B7280] leading-relaxed mb-3"
            >
              Billing. Inventory. Khata. — All in one place.{' '}
              <span className="font-semibold text-[#0D1B2A]">No training needed.</span>
            </motion.p>

            <motion.p custom={3} variants={fadeUp} initial="hidden" animate="visible"
              className="text-[#FF8A00] font-semibold italic text-lg mb-8"
            >
              Apni Dukaan. Pura Hisaab.
            </motion.p>

            <motion.div custom={4} variants={fadeUp} initial="hidden" animate="visible"
              className="flex flex-col sm:flex-row gap-3 mb-10"
            >
              <Button href="/signup" size="lg">
                Start Free Trial <ArrowRight size={20} />
              </Button>
              <button className="inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl border-2 border-[#0D1B2A]/20 text-[#0D1B2A] font-semibold hover:border-[#0D1B2A] transition-all duration-200 group">
                <span className="w-9 h-9 bg-[#0D1B2A] rounded-full flex items-center justify-center group-hover:bg-[#FF8A00] transition-colors">
                  <Play size={14} fill="white" className="text-white ml-0.5" />
                </span>
                Watch Demo
              </button>
            </motion.div>

            <motion.div custom={5} variants={fadeUp} initial="hidden" animate="visible"
              className="flex flex-wrap gap-4"
            >
              {trustBadges.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-sm text-[#6B7280]">
                  <Icon size={16} className="text-[#FF8A00]" />
                  <span className="font-medium">{text}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              {/* Main dashboard card */}
              <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 relative z-10">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-xs text-[#6B7280] font-medium">Good Morning 👋</p>
                    <p className="text-[#0D1B2A] font-bold text-lg">Ramesh Ki Dukaan</p>
                  </div>
                  <div className="w-10 h-10 bg-[#FF8A00] rounded-xl flex items-center justify-center text-white font-bold text-lg">R</div>
                </div>

                {/* Stat cards */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                  {mockStats.map(({ label, value, color }) => (
                    <div key={label} className="bg-[#F5F7FA] rounded-xl p-3">
                      <p className="text-[#6B7280] text-xs mb-1">{label}</p>
                      <p className={`font-bold text-lg ${color}`}>{value}</p>
                    </div>
                  ))}
                </div>

                {/* Recent bills */}
                <div className="border-t border-gray-100 pt-4">
                  <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-3">Recent Bills</p>
                  {[
                    { name: 'Suresh Kumar', amount: '₹1,240', time: '2 min ago', status: 'Paid' },
                    { name: 'Meena Textiles', amount: '₹3,680', time: '15 min ago', status: 'Pending' },
                    { name: 'Raj Medical', amount: '₹890', time: '1 hr ago', status: 'Paid' },
                  ].map(bill => (
                    <div key={bill.name} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
                      <div>
                        <p className="text-sm font-semibold text-[#0D1B2A]">{bill.name}</p>
                        <p className="text-xs text-[#6B7280]">{bill.time}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-[#0D1B2A]">{bill.amount}</p>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                          bill.status === 'Paid' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-[#FF8A00]'
                        }`}>{bill.status}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* CTA bar */}
                <button className="w-full mt-4 bg-[#0D1B2A] text-white rounded-xl py-3 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#FF8A00] transition-colors">
                  Create New Bill <ArrowRight size={16} />
                </button>
              </div>

              {/* Floating notification */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2, duration: 0.4 }}
                className="hidden sm:flex absolute -top-4 -right-4 bg-white rounded-xl shadow-xl border border-gray-100 px-4 py-2.5 items-center gap-2.5 z-20"
              >
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <ShieldCheck size={16} className="text-green-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#0D1B2A]">Bill Generated!</p>
                  <p className="text-xs text-[#6B7280]">GST Invoice ready</p>
                </div>
              </motion.div>

              {/* Floating inventory alert */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.6, duration: 0.4 }}
                className="hidden sm:flex absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl border border-gray-100 px-4 py-2.5 items-center gap-2.5 z-20"
              >
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                  <span className="text-[#FF8A00] text-sm">📦</span>
                </div>
                <div>
                  <p className="text-xs font-bold text-[#0D1B2A]">Low Stock Alert</p>
                  <p className="text-xs text-[#6B7280]">Sugar — 5 bags left</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
