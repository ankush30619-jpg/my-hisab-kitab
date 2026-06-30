import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import { SectionHeader } from '../components/ui/SectionHeader'
import { Button } from '../components/ui/Button'
import { ArrowRight, TrendingUp } from 'lucide-react'

export function SavingsCalculator() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const [billsPerDay, setBillsPerDay] = useState(20)
  const [minsPerBill, setMinsPerBill] = useState(5)
  const [hourlyRate, setHourlyRate] = useState(150)

  const timeSavedPerDay = Math.round((billsPerDay * minsPerBill * 0.8) / 60 * 10) / 10
  const moneySavedPerMonth = Math.round(timeSavedPerDay * hourlyRate * 26)
  const errorsSaved = Math.round(billsPerDay * 0.05 * 26)
  const roi = Math.round(((moneySavedPerMonth - 499) / 499) * 100)

  return (
    <section ref={ref} className="py-14 md:py-24 bg-[#0D1B2A] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#FF8A00]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="ROI Calculator"
            title="See How Much You'll"
            titleHighlight="Save Every Month"
            subtitle="Adjust the sliders to match your shop and see your exact savings."
            dark
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Sliders */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-7 space-y-8"
          >
            {[
              { label: 'Bills per day', value: billsPerDay, min: 5, max: 100, step: 5, unit: 'bills', setter: setBillsPerDay },
              { label: 'Minutes per bill (manual)', value: minsPerBill, min: 2, max: 15, step: 1, unit: 'min', setter: setMinsPerBill },
              { label: 'Your time value', value: hourlyRate, min: 50, max: 500, step: 50, unit: '₹/hr', setter: setHourlyRate },
            ].map((s) => (
              <div key={s.label}>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-medium text-gray-300">{s.label}</label>
                  <span className="text-[#FF8A00] font-bold text-sm bg-[#FF8A00]/10 px-3 py-1 rounded-lg">
                    {s.value} {s.unit}
                  </span>
                </div>
                <input
                  type="range"
                  min={s.min}
                  max={s.max}
                  step={s.step}
                  value={s.value}
                  onChange={e => s.setter(Number(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #FF8A00 ${((s.value - s.min) / (s.max - s.min)) * 100}%, rgba(255,255,255,0.1) 0%)`,
                    accentColor: '#FF8A00',
                  }}
                />
                <div className="flex justify-between text-xs text-gray-600 mt-1">
                  <span>{s.min} {s.unit}</span><span>{s.max} {s.unit}</span>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Results */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-4"
          >
            {[
              { label: 'Time saved per day', value: `${timeSavedPerDay} hours`, sub: '80% faster billing with MyHisaabKitab', highlight: false },
              { label: 'Money saved per month', value: `₹${moneySavedPerMonth.toLocaleString('en-IN')}`, sub: 'vs. paying someone to manage records', highlight: false },
              { label: 'Billing errors prevented', value: `${errorsSaved} errors/month`, sub: 'Avg. 5% manual billing error rate eliminated', highlight: false },
              { label: 'Return on Investment', value: `${roi}% ROI`, sub: 'After ₹499/month subscription cost', highlight: true },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                className={`rounded-2xl p-5 border ${item.highlight ? 'bg-[#FF8A00] border-[#FF8A00]' : 'bg-white/5 border-white/10'}`}
              >
                <p className={`text-xs font-semibold uppercase tracking-wide mb-1 ${item.highlight ? 'text-white/80' : 'text-gray-400'}`}>{item.label}</p>
                <p className={`text-2xl font-bold mb-1 ${item.highlight ? 'text-white' : 'text-white'}`}>{item.value}</p>
                <p className={`text-xs ${item.highlight ? 'text-white/70' : 'text-gray-500'}`}>{item.sub}</p>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.85 }}
            >
              <Button href="/signup" size="lg" className="w-full justify-center mt-2">
                <TrendingUp size={18} /> Start Saving Now — Free Trial <ArrowRight size={18} />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
