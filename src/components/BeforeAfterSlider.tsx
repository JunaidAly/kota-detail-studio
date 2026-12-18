'use client'

import { useState } from 'react'
import Image from 'next/image'
import { MoveHorizontal } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export default function BeforeAfterSlider() {
  const [position, setPosition] = useState(52)

  return (
    <section className="relative bg-[#0B0B0D] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <Badge variant="secondary" className="mb-4">
              Interactive Paint Inspector
            </Badge>
            <h2 className="font-serif text-4xl leading-tight text-[#F4F3EF] sm:text-5xl">
              See the clarity difference before you book.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            Drag the inspection bar to compare untreated dealer-wash haze against a KŌTA two-stage
            corrected clear coat under 6500K studio lighting.
          </p>
        </div>

        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#131316] select-none">
          {/* AFTER: Mirror Corrected */}
          <Image
            src="/images/hero-coupe.jpg"
            alt="Post-correction mirror gloss finish"
            fill
            sizes="(max-width: 1152px) 100vw, 1152px"
            className="object-cover"
          />

          {/* BEFORE: Swirled / Oxidized simulation clipped by slider */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <Image
              src="/images/hero-coupe.jpg"
              alt="Pre-correction swirled and hazy clear coat"
              fill
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="object-cover brightness-75 contrast-75 saturate-50 blur-[1.2px]"
            />
            {/* Subtle micro-haze veil */}
            <div
              className="absolute inset-0 opacity-35 mix-blend-screen"
              style={{
                backgroundImage:
                  'repeating-radial-gradient(circle at 60% 45%, rgba(255,255,255,0.14) 0px, transparent 3px, rgba(255,255,255,0.06) 6px)',
              }}
            />
          </div>

          {/* Corner Gloss Unit Readouts */}
          <div className="pointer-events-none absolute left-4 top-4 rounded-xl border border-white/15 bg-[#0B0B0D]/80 px-3.5 py-2 backdrop-blur-md">
            <span className="block font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
              Before Correction
            </span>
            <span className="font-mono text-sm font-semibold text-[#F4F3EF]">
              62 GU · Wash Marring
            </span>
          </div>

          <div className="pointer-events-none absolute right-4 top-4 rounded-xl border border-[#E06D3B]/40 bg-[#0B0B0D]/80 px-3.5 py-2 text-right backdrop-blur-md">
            <span className="block font-mono text-[10px] uppercase tracking-widest text-[#F4A07B]">
              After Two-Stage + 9H
            </span>
            <span className="font-mono text-sm font-semibold text-[#F4F3EF]">
              98 GU · Optical Mirror
            </span>
          </div>

          {/* Divider line + handle */}
          <div
            className="pointer-events-none absolute inset-y-0 z-10 w-[2px] bg-[#E06D3B] shadow-[0_0_16px_rgba(224,109,59,0.8)]"
            style={{ left: `${position}%` }}
          >
            <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E06D3B] bg-[#0B0B0D] text-[#E06D3B] shadow-xl">
              <MoveHorizontal className="h-5 w-5" />
            </div>
          </div>

          {/* Accessible range input overlay */}
          <input
            type="range"
            min={8}
            max={92}
            value={position}
            aria-label="Compare before and after paint correction"
            onChange={(e) => setPosition(Number(e.target.value))}
            className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>
      </div>
    </section>
  )
}
