import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'orange' | 'navy' | 'green' | 'grey'
  className?: string
}

export function Badge({ children, variant = 'orange', className = '' }: BadgeProps) {
  const variants = {
    orange: 'bg-orange-100 text-[#FF8A00] border border-orange-200',
    navy: 'bg-blue-50 text-[#0D1B2A] border border-blue-100',
    green: 'bg-green-50 text-green-700 border border-green-200',
    grey: 'bg-gray-100 text-gray-600 border border-gray-200',
  }

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}
