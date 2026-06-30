import { motion } from 'framer-motion'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { EyeOff, ArrowRight, Check, ShieldCheck } from 'lucide-react'

const steps = ['Your Details', 'Shop Info', 'Done!']

const businessTypes = ['Kirana Store', 'Medical Shop', 'Hardware Store', 'Garment Shop', 'Electronics', 'Distributor', 'Wholesaler', 'Other']

export function Signup() {
  const [step, setStep] = useState(0)
  const [show, setShow] = useState(false)
  const [form, setForm] = useState({
    name: '', phone: '', password: '',
    shopName: '', city: '', businessType: '',
  })

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }))

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F7FA] to-orange-50 flex items-center justify-center p-4">
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-orange-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-3">
            <div className="w-10 h-10">
              <svg viewBox="0 0 40 40" fill="none"><path d="M20 2L4 10V30L20 38L36 30V10L20 2Z" fill="#0D1B2A"/><path d="M12 14L20 8L28 14V26L20 32L12 26V14Z" fill="white"/><path d="M14 18H18M14 22H18M22 18H26M22 22H26" stroke="#FF8A00" strokeWidth="2" strokeLinecap="round"/></svg>
            </div>
            <span className="text-2xl font-bold"><span className="text-[#0D1B2A]">MyHisaab</span><span className="text-[#FF8A00]">Kitab</span></span>
          </Link>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl shadow-black/5 border border-gray-100 p-8">
          {/* Step indicators */}
          <div className="flex items-center justify-center gap-2 mb-7">
            {steps.map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${i < step ? 'bg-green-500 text-white' : i === step ? 'bg-[#FF8A00] text-white' : 'bg-gray-100 text-gray-400'}`}>
                  {i < step ? <Check size={14} /> : i + 1}
                </div>
                <span className={`text-xs font-medium hidden sm:block ${i === step ? 'text-[#0D1B2A]' : 'text-gray-400'}`}>{s}</span>
                {i < steps.length - 1 && <div className={`w-6 h-0.5 ${i < step ? 'bg-green-400' : 'bg-gray-200'}`} />}
              </div>
            ))}
          </div>

          {step === 0 && (
            <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <div className="mb-5">
                <h1 className="text-xl font-bold text-[#0D1B2A]">Create your free account</h1>
                <p className="text-sm text-[#6B7280] mt-0.5">14-day free trial. No credit card required.</p>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0D1B2A] mb-1.5">Full Name</label>
                <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="Ramesh Kumar" className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-[#FF8A00] focus:ring-2 focus:ring-[#FF8A00]/20 outline-none text-[#0D1B2A] font-medium transition-all" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0D1B2A] mb-1.5">Mobile Number</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#6B7280]">+91</span>
                  <input type="tel" maxLength={10} value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="98765 43210" className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 focus:border-[#FF8A00] focus:ring-2 focus:ring-[#FF8A00]/20 outline-none text-[#0D1B2A] font-medium transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0D1B2A] mb-1.5">Password</label>
                <div className="relative">
                  <input type={show ? 'text' : 'password'} value={form.password} onChange={e => set('password', e.target.value)} placeholder="Min. 8 characters" className="w-full px-4 pr-12 py-3.5 rounded-xl border border-gray-200 focus:border-[#FF8A00] focus:ring-2 focus:ring-[#FF8A00]/20 outline-none text-[#0D1B2A] font-medium transition-all" />
                  <button type="button" onClick={() => setShow(!show)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B7280]"><EyeOff size={18} /></button>
                </div>
              </div>
              <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }} onClick={() => setStep(1)} className="w-full bg-[#FF8A00] text-white font-bold py-4 rounded-xl hover:bg-[#e67a00] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-orange-200 mt-2">
                Continue <ArrowRight size={18} />
              </motion.button>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
              <div className="mb-5">
                <h1 className="text-xl font-bold text-[#0D1B2A]">Tell us about your shop</h1>
                <p className="text-sm text-[#6B7280] mt-0.5">We'll personalise MyHisaabKitab for you.</p>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0D1B2A] mb-1.5">Shop Name</label>
                <input value={form.shopName} onChange={e => set('shopName', e.target.value)} placeholder="e.g. Ramesh General Store" className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-[#FF8A00] focus:ring-2 focus:ring-[#FF8A00]/20 outline-none text-[#0D1B2A] font-medium transition-all" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0D1B2A] mb-1.5">City</label>
                <input value={form.city} onChange={e => set('city', e.target.value)} placeholder="e.g. Jaipur" className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-[#FF8A00] focus:ring-2 focus:ring-[#FF8A00]/20 outline-none text-[#0D1B2A] font-medium transition-all" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0D1B2A] mb-2">Business Type</label>
                <div className="grid grid-cols-2 gap-2">
                  {businessTypes.map(b => (
                    <button key={b} type="button" onClick={() => set('businessType', b)} className={`py-2.5 px-3 rounded-xl text-sm font-medium border-2 transition-all ${form.businessType === b ? 'border-[#FF8A00] bg-orange-50 text-[#FF8A00]' : 'border-gray-200 text-[#6B7280] hover:border-gray-300'}`}>{b}</button>
                  ))}
                </div>
              </div>
              <div className="flex gap-3 mt-2">
                <button onClick={() => setStep(0)} className="flex-1 py-4 rounded-xl border-2 border-gray-200 text-[#6B7280] font-semibold hover:border-gray-300 transition-colors">Back</button>
                <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }} onClick={() => setStep(2)} className="flex-[2] bg-[#FF8A00] text-white font-bold py-4 rounded-xl hover:bg-[#e67a00] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-orange-200">
                  Start Free Trial <ArrowRight size={18} />
                </motion.button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-6">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring', stiffness: 200 }} className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                <Check size={36} className="text-green-500" strokeWidth={3} />
              </motion.div>
              <h2 className="text-2xl font-bold text-[#0D1B2A] mb-2">You're all set! 🎉</h2>
              <p className="text-[#6B7280] text-sm mb-2">Welcome to MyHisaabKitab, <strong className="text-[#0D1B2A]">{form.name || 'friend'}</strong>!</p>
              <p className="text-[#6B7280] text-sm mb-7"><strong className="text-[#FF8A00]">{form.shopName || 'Your shop'}</strong> is ready to go.</p>
              <motion.a href="/dashboard" whileHover={{ scale: 1.02 }} className="inline-flex items-center gap-2 bg-[#FF8A00] text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-orange-200">
                Go to Dashboard <ArrowRight size={18} />
              </motion.a>
            </motion.div>
          )}
        </div>

        <p className="text-center text-sm text-[#6B7280] mt-5">
          Already have an account? <Link to="/login" className="text-[#FF8A00] font-bold hover:underline">Login →</Link>
        </p>
        <div className="flex items-center justify-center gap-2 mt-3 text-xs text-[#6B7280]">
          <ShieldCheck size={13} className="text-green-500" /> Your data is encrypted and secure
        </div>
      </motion.div>
    </div>
  )
}
