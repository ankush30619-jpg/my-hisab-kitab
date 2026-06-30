import type { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  variant?: 'primary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  onClick?: () => void
  href?: string
  className?: string
  type?: 'button' | 'submit'
}

export function Button({ children, variant = 'primary', size = 'md', onClick, href, className = '', type = 'button' }: ButtonProps) {
  const base = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 cursor-pointer whitespace-nowrap'

  const variants = {
    primary: 'bg-[#FF8A00] text-white hover:bg-[#e67a00] shadow-lg shadow-orange-200 hover:shadow-orange-300 hover:-translate-y-0.5',
    ghost: 'bg-transparent text-[#0D1B2A] border-2 border-[#0D1B2A] hover:bg-[#0D1B2A] hover:text-white',
    outline: 'bg-transparent text-white border-2 border-white hover:bg-white hover:text-[#0D1B2A]',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm gap-1.5',
    md: 'px-6 py-3 text-base gap-2',
    lg: 'px-8 py-4 text-lg gap-2',
  }

  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return <a href={href} className={classes}>{children}</a>
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  )
}
