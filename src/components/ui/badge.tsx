import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-mono uppercase tracking-[0.14em] transition-colors',
  {
    variants: {
      variant: {
        default: 'border-[#E06D3B]/40 bg-[#E06D3B]/15 text-[#F4A07B]',
        secondary: 'border-white/10 bg-white/5 text-[#F4F3EF]/80',
        outline: 'border-white/15 text-[#F4F3EF]/70',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
