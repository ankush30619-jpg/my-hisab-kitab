import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { Button } from '../components/ui/Button'

export function FinalCTA() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section ref={ref} className="py-24 bg-[#0D1B2A] relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FF8A00]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 bg-[#FF8A00]/20 text-[#FF8A00] text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 bg-[#FF8A00] rounded-full animate-pulse" />
            Join 10,000+ Happy Shop Owners
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-4">
            Your shop deserves better than a{' '}
            <span className="text-[#FF8A00] line-through opacity-60">paper register</span>
          </h2>

          <p className="text-gray-400 text-lg mb-3 leading-relaxed">
            Switch to MyHisaabKitab today — it takes less than 5 minutes to set up.
          </p>

          <p className="text-[#FF8A00] font-semibold italic text-xl mb-10">
            Apni Dukaan. Pura Hisaab.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button href="/signup" size="lg">
              Start Free Trial <ArrowRight size={20} />
            </Button>
            <Button href="/demo" size="lg" variant="outline">
              Book a Free Demo
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
            {[
              '✓ 14-day free trial',
              '✓ No credit card required',
              '✓ Cancel anytime',
              '✓ Setup in 5 minutes',
            ].map(item => (
              <span key={item} className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-[#FF8A00]" />
                {item.replace('✓ ', '')}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
