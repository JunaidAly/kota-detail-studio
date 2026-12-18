'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { gsap, useGSAP } from '@/lib/gsap'

export default function CraftReveal() {
  const wrapRef = useRef<HTMLElement>(null)

  // Recipe R9: Mask / clip-path reveal + image zoom
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.reveal-box',
          { clipPath: 'inset(14% 12% 14% 12% round 28px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 0px)',
            ease: 'none',
            scrollTrigger: {
              trigger: '.reveal-box',
              start: 'top 82%',
              end: 'top 15%',
              scrub: true,
            },
          }
        )

        gsap.fromTo(
          '.reveal-box-img',
          { scale: 1.18 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.reveal-box',
              start: 'top 82%',
              end: 'top 15%',
              scrub: true,
            },
          }
        )
      })
    },
    { scope: wrapRef }
  )

  return (
    <section ref={wrapRef} className="relative bg-[#0B0B0D] py-12">
      <div className="reveal-box relative h-[70svh] min-h-[420px] w-full overflow-hidden">
        <Image
          src="/images/interior-alcantara.jpg"
          alt="Meticulously detailed matte black Alcantara and leather sports car cockpit"
          fill
          sizes="100vw"
          className="reveal-box-img object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-6 pb-12 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E06D3B]">
            Cabin Preservation
          </p>
          <h2 className="mt-2 max-w-xl font-serif text-3xl text-[#F4F3EF] sm:text-5xl">
            Zero-shine OEM matte finish. Never silicone, never grease.
          </h2>
        </div>
      </div>
    </section>
  )
}
