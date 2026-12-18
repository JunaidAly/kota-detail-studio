'use client'

import { useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Calendar, Gauge, ShieldCheck } from 'lucide-react'
import { gsap, useGSAP } from '@/lib/gsap'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import MagneticButton from '@/components/MagneticButton'
import BookingDialog from '@/components/BookingDialog'

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-stagger', {
          autoAlpha: 0,
          y: 28,
          stagger: 0.1,
          duration: 0.9,
          ease: 'power3.out',
          delay: 0.1,
        })

        // Recipe R6: subtle parallax depth on the studio vehicle
        gsap.to('.hero-car-parallax', {
          yPercent: 12,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-svh items-center overflow-hidden bg-[#0B0B0D] pt-24 pb-16"
    >
      {/* Background studio coupe locked to #0B0B0D */}
      <div className="hero-car-parallax pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/hero-coupe.jpg"
          alt="Mirror-corrected dark metallic sports coupe in KOTA detailing studio"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_center] opacity-90 sm:object-right"
        />
        {/* Left-side editorial vignette for crisp WCAG contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0D] via-[#0B0B0D]/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0B0B0D] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <div className="hero-stagger mb-6">
            <Badge>South Congress, Austin · Est. 2019</Badge>
          </div>

          <h1 className="hero-stagger font-serif text-5xl leading-[1.03] tracking-tight text-[#F4F3EF] sm:text-7xl">
            Paint correction engineered to{' '}
            <span className="italic text-[#E06D3B]">optical</span> glass.
          </h1>

          <p className="hero-stagger mt-6 max-w-lg text-base leading-relaxed text-[#D4D4D8] sm:text-lg">
            Boutique automotive preservation for enthusiasts and daily drivers. Ultrasonic paint
            mapping, multi-stage machine jeweling, IR-cured 9H ceramic, and wrapped-edge PPF.
          </p>

          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Button asChild size="lg">
                <Link href="/services">
                  Build Instant Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </MagneticButton>

            <BookingDialog
              trigger={
                <Button variant="outline" size="lg">
                  <Calendar className="h-4 w-4" />
                  Book Paint Audit
                </Button>
              }
            />
          </div>

          {/* Studio telemetry strip */}
          <div className="hero-stagger mt-14 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-6">
            <div>
              <div className="flex items-center gap-1.5 font-mono text-xs text-[#E06D3B]">
                <Gauge className="h-3.5 w-3.5" />
                98 GU
              </div>
              <p className="mt-1 text-xs text-[#A1A1AA]">Specular gloss target</p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-mono text-xs text-[#E06D3B]">
                <ShieldCheck className="h-3.5 w-3.5" />
                10-YR
              </div>
              <p className="mt-1 text-xs text-[#A1A1AA]">Recorded PPF warranty</p>
            </div>
            <div>
              <div className="font-mono text-xs text-[#F4F3EF]">4 BAYS</div>
              <p className="mt-1 text-xs text-[#A1A1AA]">Dust-filtered &amp; IR-cured</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
