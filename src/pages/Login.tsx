import { motion } from 'framer-motion'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff, ArrowRight, ShieldCheck } from 'lucide-react'
import AuthLayout from '../components/ui/smart-hover-auth-layout'

export function Login() {
  const [show, setShow] = useState(false)
  const [form, setForm] = useState({ phone: '', password: '' })

  return (
    <AuthLayout>
      {/* Logo */}
      <div className="text-center mb-7">
        <Link to="/" className="inline-flex items-center gap-2.5 group">
          <div className="w-9 h-9">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 2L4 10V30L20 38L36 30V10L20 2Z" fill="#0D1B2A"/>
              <path d="M12 14L20 8L28 14V26L20 32L12 26V14Z" fill="white"/>
              <path d="M14 18H18M14 22H18M22 18H26M22 22H26" stroke="#FF8A00" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="text-xl font-bold">
            <span className="text-[#0D1B2A]">MyHisaab</span>
            <span className="text-[#FF8A00]">Kitab</span>
          </span>
        </Link>
      </div>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#0D1B2A] mb-1">Welcome back 👋</h1>
        <p className="text-[#6B7280] text-sm">Login to your shop dashboard</p>
      </div>

      <form className="space-y-4" onSubmit={e => e.preventDefault()}>
        <div>
          <label className="block text-sm font-semibold text-[#0D1B2A] mb-1.5">Mobile Number</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#6B7280]">+91</span>
            <input
              type="tel"
              placeholder="98765 43210"
              maxLength={10}
              value={form.phone}
              onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
              className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 focus:border-[#FF8A00] focus:ring-2 focus:ring-[#FF8A00]/20 outline-none text-[#0D1B2A] font-medium transition-all bg-white"
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-sm font-semibold text-[#0D1B2A]">Password</label>
            <Link to="/forgot-password" className="text-xs text-[#FF8A00] font-semibold hover:underline">Forgot password?</Link>
          </div>
          <div className="relative">
            <input
              type={show ? 'text' : 'password'}
              placeholder="Enter your password"
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              className="w-full px-4 pr-12 py-3.5 rounded-xl border border-gray-200 focus:border-[#FF8A00] focus:ring-2 focus:ring-[#FF8A00]/20 outline-none text-[#0D1B2A] font-medium transition-all bg-white"
            />
            <button type="button" onClick={() => setShow(!show)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#0D1B2A]">
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="w-full bg-[#FF8A00] text-white font-bold py-4 rounded-xl hover:bg-[#e67a00] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-orange-200 mt-2"
        >
          Login to Dashboard <ArrowRight size={18} />
        </motion.button>
      </form>

      <div className="relative my-5">
        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100" /></div>
        <div className="relative text-center"><span className="bg-white px-3 text-xs text-[#6B7280]">or</span></div>
      </div>

      <p className="text-center text-sm text-[#6B7280] mb-4">
        New to MyHisaabKitab?{' '}
        <Link to="/signup" className="text-[#FF8A00] font-bold hover:underline">Start free trial →</Link>
      </p>

      <div className="flex items-center justify-center gap-2 text-xs text-[#6B7280]">
        <ShieldCheck size={13} className="text-green-500" />
        Your data is encrypted and secure
      </div>
    </AuthLayout>
  )
}
