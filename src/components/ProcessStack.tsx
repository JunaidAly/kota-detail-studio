'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { gsap, useGSAP } from '@/lib/gsap'
import { Badge } from '@/components/ui/badge'
import { PROCESS_STAGES } from '@/lib/studio-data'

export default function ProcessStack() {
  const containerRef = useRef<HTMLElement>(null)

  // Recipe R10: Stacking cards (previous card scales down & dims as next arrives)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('.stack-card')
        cards.forEach((card, index) => {
          if (index === cards.length - 1) return
          gsap.to(card, {
            scale: 0.92,
            opacity: 0.45,
            ease: 'none',
            scrollTrigger: {
              trigger: cards[index + 1],
              start: 'top bottom',
              end: 'top 14%',
              scrub: true,
            },
          })
        })
      })
    },
    { scope: containerRef }
  )

  return (
    <section ref={containerRef} className="relative bg-[#0B0B0D] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mb-16 max-w-2xl">
          <Badge className="mb-4">The 3-Stage Protocol</Badge>
          <h2 className="font-serif text-4xl leading-tight text-[#F4F3EF] sm:text-5xl">
            Every vehicle follows a measured, repeatable craft sequence.
          </h2>
        </div>

        <div className="space-y-10 md:space-y-16">
          {PROCESS_STAGES.map((stage) => (
            <article
              key={stage.step}
              className="stack-card overflow-hidden rounded-3xl border border-white/10 bg-[#131316] shadow-2xl"
            >
              <div className="grid items-stretch lg:grid-cols-12">
                <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs tracking-widest text-[#E06D3B]">
                      <span>STEP {stage.step}</span>
                      <span className="text-[#A1A1AA]">{stage.label}</span>
                    </div>
                    <h3 className="mt-6 font-serif text-3xl leading-snug text-[#F4F3EF] sm:text-4xl">
                      {stage.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                      {stage.description}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-white/10 pt-6">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                      {stage.metricLabel}
                    </span>
                    <span className="mt-1 block font-mono text-2xl font-semibold text-[#F4F3EF]">
                      {stage.metricValue}
                    </span>
                  </div>
                </div>

                <div className="relative min-h-[280px] lg:col-span-7 lg:min-h-[440px]">
                  <Image
                    src={stage.image}
                    alt={stage.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
