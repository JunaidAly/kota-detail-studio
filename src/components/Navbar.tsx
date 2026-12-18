'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import MagneticButton from '@/components/MagneticButton'
import BookingDialog from '@/components/BookingDialog'
import { cn } from '@/lib/utils'

export default function Navbar() {
  const pathname = usePathname()

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-8">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border border-white/10 bg-[#0B0B0D]/75 px-4 backdrop-blur-xl sm:px-6"
      >
        <Link href="/" className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E06D3B] shadow-[0_0_12px_#E06D3B]" />
          <span className="font-mono text-sm font-semibold tracking-[0.22em] text-[#F4F3EF]">
            KŌTA
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA] sm:inline">
            Auto Atelier
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/"
            className={cn(
              'rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm',
              pathname === '/'
                ? 'bg-white/10 text-[#F4F3EF]'
                : 'text-[#A1A1AA] hover:text-[#F4F3EF]'
            )}
          >
            Studio
          </Link>
          <Link
            href="/services"
            className={cn(
              'rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm',
              pathname === '/services'
                ? 'bg-white/10 text-[#F4F3EF]'
                : 'text-[#A1A1AA] hover:text-[#F4F3EF]'
            )}
          >
            Services &amp; Quote
          </Link>
        </div>

        <MagneticButton>
          <BookingDialog
            trigger={
              <Button size="sm" className="gap-1.5">
                <span className="hidden sm:inline">Reserve a Bay</span>
                <span className="sm:hidden">Book</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Button>
            }
          />
        </MagneticButton>
      </nav>
    </header>
  )
}
