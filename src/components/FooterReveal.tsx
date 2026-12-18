import Link from 'next/link'
import { MapPin, Clock, Phone } from 'lucide-react'

export default function FooterReveal() {
  return (
    <footer className="relative bg-[#111114] text-[#F4F3EF] md:fixed md:inset-x-0 md:bottom-0 md:z-0 md:h-[520px]">
      <div className="mx-auto flex h-full max-w-6xl flex-col justify-between px-6 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E06D3B]">
              KŌTA Auto Atelier
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
              Climate-controlled paint correction, 9H ceramic coating, and self-healing PPF studio
              in South Congress, Austin.
            </p>
          </div>

          <div className="space-y-2.5 text-sm text-[#A1A1AA]">
            <p className="font-mono text-xs uppercase tracking-widest text-[#F4F3EF]">Studio</p>
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E06D3B]" />
              418 Mercer Industrial Way, Austin, TX 78704
            </p>
            <p className="flex items-center gap-2">
              <Clock className="h-4 w-4 shrink-0 text-[#E06D3B]" />
              Tue–Sat · 8:00 AM – 6:00 PM
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-[#E06D3B]" />
              (512) 555-0194
            </p>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="font-mono text-xs uppercase tracking-widest text-[#F4F3EF]">Navigate</p>
            <ul className="space-y-2 text-[#A1A1AA]">
              <li>
                <Link href="/" className="transition-colors hover:text-[#E06D3B]">
                  Studio Overview
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition-colors hover:text-[#E06D3B]">
                  Packages &amp; Quote Builder
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <span
              aria-hidden="true"
              className="select-none font-serif text-7xl leading-none tracking-tight text-[#F4F3EF]/90 sm:text-9xl"
            >
              KŌTA
            </span>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#A1A1AA]">
              © {new Date().getFullYear()} KŌTA Auto Atelier · Built by Junaid Ali
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
