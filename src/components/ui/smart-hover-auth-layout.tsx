import React, { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Star } from "lucide-react"
import { cn } from "../../lib/utils"

// ==========================================
// 1. ANIMATED WAVE BACKGROUND
// ==========================================
export function AnimatedWaveBackground() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none flex items-center justify-center opacity-30">
      <motion.svg
        viewBox="0 0 1000 1000"
        className="w-[150%] h-[150%] min-w-[1200px]"
        preserveAspectRatio="xMidYMid slice"
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
      >
        <motion.path
          d="M485.5 137.5C646.5 137.5 777.5 268.5 777.5 429.5C777.5 590.5 646.5 721.5 485.5 721.5C324.5 721.5 193.5 590.5 193.5 429.5C193.5 268.5 324.5 137.5 485.5 137.5Z"
          stroke="#FF8A00"
          strokeWidth="1.5"
          fill="none"
          animate={{
            d: [
              "M485.5 137.5C646.5 137.5 777.5 268.5 777.5 429.5C777.5 590.5 646.5 721.5 485.5 721.5C324.5 721.5 193.5 590.5 193.5 429.5C193.5 268.5 324.5 137.5 485.5 137.5Z",
              "M415.5 197.5C596.5 107.5 837.5 228.5 797.5 459.5C757.5 690.5 546.5 781.5 385.5 721.5C224.5 661.5 143.5 540.5 243.5 379.5C343.5 218.5 234.5 287.5 415.5 197.5Z",
              "M485.5 137.5C646.5 137.5 777.5 268.5 777.5 429.5C777.5 590.5 646.5 721.5 485.5 721.5C324.5 721.5 193.5 590.5 193.5 429.5C193.5 268.5 324.5 137.5 485.5 137.5Z"
            ]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M515.5 217.5C636.5 217.5 737.5 318.5 737.5 439.5C737.5 560.5 636.5 661.5 515.5 661.5C394.5 661.5 293.5 560.5 293.5 439.5C293.5 318.5 394.5 217.5 515.5 217.5Z"
          stroke="#FF8A00"
          strokeWidth="1.5"
          fill="none"
          animate={{
            d: [
              "M515.5 217.5C636.5 217.5 737.5 318.5 737.5 439.5C737.5 560.5 636.5 661.5 515.5 661.5C394.5 661.5 293.5 560.5 293.5 439.5C293.5 318.5 394.5 217.5 515.5 217.5Z",
              "M455.5 277.5C606.5 207.5 767.5 278.5 757.5 429.5C747.5 580.5 586.5 691.5 455.5 641.5C324.5 591.5 273.5 490.5 333.5 359.5C393.5 228.5 304.5 347.5 455.5 277.5Z",
              "M515.5 217.5C636.5 217.5 737.5 318.5 737.5 439.5C737.5 560.5 636.5 661.5 515.5 661.5C394.5 661.5 293.5 560.5 293.5 439.5C293.5 318.5 394.5 217.5 515.5 217.5Z"
            ]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.path
          d="M545.5 297.5C626.5 297.5 697.5 368.5 697.5 449.5C697.5 530.5 626.5 601.5 545.5 601.5C464.5 601.5 393.5 530.5 393.5 449.5C393.5 368.5 464.5 297.5 545.5 297.5Z"
          stroke="#FF8A00"
          strokeWidth="1.5"
          fill="none"
          animate={{
            d: [
              "M545.5 297.5C626.5 297.5 697.5 368.5 697.5 449.5C697.5 530.5 626.5 601.5 545.5 601.5C464.5 601.5 393.5 530.5 393.5 449.5C393.5 368.5 464.5 297.5 545.5 297.5Z",
              "M495.5 337.5C616.5 297.5 707.5 338.5 697.5 459.5C687.5 580.5 556.5 631.5 455.5 581.5C354.5 531.5 343.5 460.5 383.5 379.5C423.5 298.5 374.5 377.5 495.5 337.5Z",
              "M545.5 297.5C626.5 297.5 697.5 368.5 697.5 449.5C697.5 530.5 626.5 601.5 545.5 601.5C464.5 601.5 393.5 530.5 393.5 449.5C393.5 368.5 464.5 297.5 545.5 297.5Z"
            ]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />
      </motion.svg>
    </div>
  )
}

// ==========================================
// 2. SCROLLING TESTIMONIALS (MyHisaabKitab)
// ==========================================
type Review = {
  id?: string
  name: string
  role?: string
  text: string
  rating: number
  avatar?: string
  avatarColor?: string
}

const SHOP_REVIEWS: Review[] = [
  {
    id: "1", name: "Ramesh Gupta", role: "Kirana Store · Jaipur",
    text: "Pehle roz 2 ghante bill likhne mein jaate the. Ab 5 minute mein sab ho jaata hai. MyHisaabKitab meri dukaan ka sabse bada fayda hai.",
    rating: 5, avatarColor: "bg-orange-500",
  },
  {
    id: "2", name: "Priya Sharma", role: "Medical Shop · Pune",
    text: "Expiry date tracking ne meri bohot help ki. GST filing bhi asaan ho gayi. Highly recommend karta hoon!",
    rating: 5, avatarColor: "bg-blue-500",
  },
  {
    id: "3", name: "Sukhwinder Singh", role: "Hardware Distributor · Ludhiana",
    text: "Party ledger feature best hai. 50+ parties ka hisaab ek jagah hai. WhatsApp pe statement bhejna customers ko bahut pasand aata hai.",
    rating: 5, avatarColor: "bg-green-600",
  },
  {
    id: "4", name: "Meena Agarwal", role: "Garment Shop · Surat",
    text: "Stock tracking se ab koi item out of stock nahi hota. Sales bhi 20% badh gayi kyunki ab sahi time pe reorder karte hain.",
    rating: 5, avatarColor: "bg-purple-500",
  },
  {
    id: "5", name: "Vijay Patel", role: "Electronics Store · Ahmedabad",
    text: "Serial number tracking aur warranty management bahut useful hai. Pehle manually track karna padta tha, ab sab automatic hai.",
    rating: 4, avatarColor: "bg-teal-500",
  },
  {
    id: "6", name: "Anita Yadav", role: "Dairy Shop · Lucknow",
    text: "Bahut simple app hai. Maine ek din mein seekh liya. Mera beta bhi iske baare mein kehta tha. Ab hum dono milke chalate hain dukaan.",
    rating: 5, avatarColor: "bg-rose-500",
  },
]

const TestimonialCard = ({ review }: { review: Review }) => {
  const initials = review.name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase()

  return (
    <motion.div
      className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-5 cursor-pointer backdrop-blur-sm"
      whileHover={{ scale: 1.03, y: -6, boxShadow: "0 20px 40px rgba(255,138,0,0.15)" }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <div className="flex gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className={cn("w-3.5 h-3.5", i < review.rating ? "fill-[#FF8A00] text-[#FF8A00]" : "fill-zinc-700 text-zinc-700")} />
        ))}
      </div>
      <p className="text-zinc-300 text-sm leading-relaxed mb-4">"{review.text}"</p>
      <div className="flex items-center gap-3">
        <div className={cn("w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0", review.avatarColor ?? "bg-zinc-600")}>
          {initials}
        </div>
        <div>
          <div className="text-sm font-bold text-white">{review.name}</div>
          <div className="text-xs text-zinc-500">{review.role}</div>
        </div>
      </div>
    </motion.div>
  )
}

export function ScrollingTestimonials() {
  const doubled = [...SHOP_REVIEWS, ...SHOP_REVIEWS, ...SHOP_REVIEWS]
  const col1 = doubled.slice(0, 6)
  const col2 = doubled.slice(6, 12)
  const col3 = doubled.slice(12, 18)

  return (
    <div className="w-full h-full relative flex flex-col">
      <AnimatedWaveBackground />

      <div className="w-full flex flex-col items-center justify-center pt-10 pb-6 relative z-30 px-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 flex-shrink-0">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 2L4 10V30L20 38L36 30V10L20 2Z" fill="#FF8A00"/>
              <path d="M12 14L20 8L28 14V26L20 32L12 26V14Z" fill="white"/>
              <path d="M14 18H18M14 22H18M22 18H26M22 22H26" stroke="#0D1B2A" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="text-lg font-bold"><span className="text-white">MyHisaab</span><span className="text-[#FF8A00]">Kitab</span></span>
        </div>
        <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mb-2 text-center leading-tight">
          10,000+ Shops <span className="text-[#FF8A00]">Love Us</span>
        </h2>
        <p className="text-zinc-400 text-sm text-center mb-6">Real stories from real Indian shop owners.</p>
        <div className="flex items-center gap-4 flex-wrap justify-center">
          {["GST Ready", "Works Offline", "Hindi Support", "Free Trial"].map(b => (
            <span key={b} className="text-xs font-semibold bg-[#FF8A00]/10 text-[#FF8A00] border border-[#FF8A00]/20 px-3 py-1 rounded-full">{b}</span>
          ))}
        </div>
      </div>

      <div className="absolute top-0 inset-x-0 h-48 bg-gradient-to-b from-[#0D1B2A] to-transparent z-20 pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#0D1B2A] to-transparent z-20 pointer-events-none" />

      <div className="flex-1 overflow-hidden relative z-10 px-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 h-full">
          <div className="flex flex-col overflow-hidden relative pt-6">
            <motion.div className="flex flex-col w-full" animate={{ y: ["0%", "-50%"] }} transition={{ repeat: Infinity, duration: 30, ease: "linear" }}>
              {[...col1, ...col1].map((r, i) => <TestimonialCard key={`c1-${i}`} review={r} />)}
            </motion.div>
          </div>
          <div className="hidden sm:flex flex-col overflow-hidden relative">
            <motion.div className="flex flex-col w-full" animate={{ y: ["-50%", "0%"] }} transition={{ repeat: Infinity, duration: 36, ease: "linear" }}>
              {[...col2, ...col2].map((r, i) => <TestimonialCard key={`c2-${i}`} review={r} />)}
            </motion.div>
          </div>
          <div className="hidden lg:flex flex-col overflow-hidden relative pt-10">
            <motion.div className="flex flex-col w-full" animate={{ y: ["0%", "-50%"] }} transition={{ repeat: Infinity, duration: 42, ease: "linear" }}>
              {[...col3, ...col3].map((r, i) => <TestimonialCard key={`c3-${i}`} review={r} />)}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ==========================================
// 3. SMART HOVER MARQUEE (MyHisaabKitab)
// ==========================================
interface MarqueeItem {
  id: string
  label: string
  imageUrl: string | null
}

const MARQUEE_ITEMS: MarqueeItem[] = [
  { id: "1", label: "BILLING MADE EASY", imageUrl: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=500&h=300&fit=crop&q=80" },
  { id: "2", label: "INVENTORY CONTROL", imageUrl: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=500&h=300&fit=crop&q=80" },
  { id: "3", label: "GST FILING", imageUrl: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=500&h=300&fit=crop&q=80" },
  { id: "4", label: "PARTY KHATA", imageUrl: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=500&h=300&fit=crop&q=80" },
  { id: "5", label: "APNI DUKAAN", imageUrl: null },
]

const SmartMarqueeItem = ({ item }: { item: MarqueeItem }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [popConfig, setPopConfig] = useState({ x: 0, y: 0, rotate: 0 })

  const handleMouseEnter = (e: React.MouseEvent) => {
    setIsHovered(true)
    const cx = window.innerWidth / 2
    const cy = window.innerHeight / 2
    const { clientX, clientY } = e
    const distX = Math.abs(clientX - cx)
    const distY = Math.abs(clientY - cy)
    let nx = 0, ny = 0, nr = 0
    if (distY > distX) {
      ny = clientY < cy ? -120 : 120
      nr = clientX < cx ? (clientY < cy ? -8 : 8) : (clientY < cy ? 8 : -8)
    } else {
      nx = clientX < cx ? 140 : -140
      nr = clientX < cx ? 12 : -12
    }
    setPopConfig({ x: nx, y: ny, rotate: nr })
  }

  return (
    <div
      className="relative flex items-center gap-16 shrink-0 cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span className={cn(
        "text-5xl md:text-7xl font-black tracking-tighter uppercase transition-colors duration-300 select-none",
        isHovered ? "text-[#FF8A00]" : "text-white/10"
      )}>
        {item.label}
      </span>

      {item.imageUrl && (
        <motion.div
          className="absolute z-[100] left-1/2 top-1/2 -ml-14 -mt-16 md:-ml-20 md:-mt-24 w-28 h-36 md:w-40 md:h-48 pointer-events-none shadow-2xl rounded-xl overflow-hidden"
          initial={{ scale: 0, opacity: 0, x: 0, y: 0, rotate: 0 }}
          animate={isHovered
            ? { scale: 1, opacity: 1, x: popConfig.x, y: popConfig.y, rotate: popConfig.rotate }
            : { scale: 0, opacity: 0, x: 0, y: 0, rotate: 0 }
          }
          transition={{ type: "spring", stiffness: 350, damping: 20 }}
        >
          <img src={item.imageUrl} alt={item.label} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2A]/60 to-transparent" />
          <div className="absolute bottom-2 left-2 right-2">
            <span className="text-white text-xs font-bold bg-[#FF8A00] px-2 py-0.5 rounded-md">{item.label}</span>
          </div>
        </motion.div>
      )}
    </div>
  )
}

export const LoginMarquee: React.FC = () => {
  const TOTAL_ROWS = 7
  const loop = Array(5).fill(null)

  return (
    <div className="absolute inset-0 bg-[#0D1B2A] flex flex-col justify-center overflow-hidden py-2 gap-5 select-none z-0">
      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0D1B2A] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0D1B2A] to-transparent z-10 pointer-events-none" />

      {Array.from({ length: TOTAL_ROWS }).map((_, rowIndex) => {
        const item = MARQUEE_ITEMS[rowIndex % MARQUEE_ITEMS.length]
        const isEven = rowIndex % 2 === 0
        return (
          <div key={`${item.id}-${rowIndex}`} className="w-full flex items-center py-1">
            <motion.div
              className="flex items-center whitespace-nowrap gap-16 w-max"
              animate={{ x: isEven ? ["0%", "-50%"] : ["-50%", "0%"] }}
              transition={{ repeat: Infinity, ease: "linear", duration: 38 }}
            >
              {[...loop, ...loop].map((_, idx) => (
                <SmartMarqueeItem key={idx} item={item} />
              ))}
            </motion.div>
          </div>
        )
      })}
    </div>
  )
}

// ==========================================
// 4. MAIN AUTH LAYOUT
// ==========================================
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full min-h-screen lg:h-screen lg:overflow-hidden flex flex-col lg:flex-row">

      {/* LEFT — Form + Marquee background */}
      <div className="w-full lg:w-1/2 min-h-screen lg:h-full relative flex items-center justify-center p-4 py-10 lg:py-4 z-10">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <LoginMarquee />
        </div>

        {/* Glassmorphism form card */}
        <div className="relative z-50 w-full max-w-md p-6 md:p-8 bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20">
          {children}
        </div>
      </div>

      {/* RIGHT — Scrolling testimonials */}
      <div className="hidden lg:flex w-full lg:w-1/2 h-full overflow-hidden bg-[#0D1B2A] relative border-l border-[#FF8A00]/10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF8A00]/5 via-transparent to-transparent pointer-events-none z-0" />
        <div className="relative z-10 w-full h-full flex flex-col justify-center">
          <ScrollingTestimonials />
        </div>
      </div>

    </div>
  )
}
