import Link from 'next/link'
import { ArrowRight, Star } from 'lucide-react'
import HeroSection from '@/components/HeroSection'
import BeforeAfterSlider from '@/components/BeforeAfterSlider'
import ProcessStack from '@/components/ProcessStack'
import CraftReveal from '@/components/CraftReveal'
import Reveal from '@/components/Reveal'
import MagneticButton from '@/components/MagneticButton'
import BookingDialog from '@/components/BookingDialog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { TESTIMONIALS } from '@/lib/studio-data'

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* Authority & Philosophy Strip */}
      <section className="studio-grid border-y border-white/10 bg-[#0F0F12] py-20">
        <Reveal className="mx-auto grid max-w-6xl gap-10 px-6 sm:px-8 lg:grid-cols-12 lg:items-center">
          <div data-reveal className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E06D3B]">
              Why Enthusiasts Drive Across Town
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-snug text-[#F4F3EF] sm:text-5xl">
              We don&apos;t run a 20-minute tunnel wash. We restore clear coat one panel at a time.
            </h2>
          </div>
          <div data-reveal data-delay="0.12" className="grid grid-cols-2 gap-6 lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-[#0B0B0D] p-5">
              <p className="font-mono text-3xl font-semibold text-[#F4F3EF]">1,400+</p>
              <p className="mt-1 text-xs text-[#A1A1AA]">Vehicles corrected &amp; coated</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0B0B0D] p-5">
              <p className="font-mono text-3xl font-semibold text-[#E06D3B]">5.0 ★</p>
              <p className="mt-1 text-xs text-[#A1A1AA]">Verified owner rating</p>
            </div>
          </div>
        </Reveal>
      </section>

      <BeforeAfterSlider />
      <ProcessStack />
      <CraftReveal />

      {/* Client Garage Testimonials */}
      <section className="bg-[#0B0B0D] py-24 sm:py-32">
        <Reveal className="mx-auto max-w-6xl px-6 sm:px-8">
          <div data-reveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Badge variant="secondary" className="mb-4">
                Client Garage
              </Badge>
              <h2 className="font-serif text-4xl text-[#F4F3EF] sm:text-5xl">
                Trusted with daily drivers and track-day icons.
              </h2>
            </div>
            <Button asChild variant="outline">
              <Link href="/services">
                View All Packages
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <Card key={item.owner} data-reveal data-delay={String(idx * 0.08)}>
                <CardContent className="flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="mb-4 flex gap-1 text-[#E06D3B]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-[#D4D4D8]">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-4">
                    <p className="text-sm font-semibold text-[#F4F3EF]">{item.owner}</p>
                    <p className="font-mono text-[11px] text-[#A1A1AA]">{item.vehicle}</p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[#E06D3B]">
                      {item.service}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Final Studio CTA Band */}
      <section className="border-t border-white/10 bg-[#0F0F12] py-24">
        <Reveal className="mx-auto max-w-4xl px-6 text-center sm:px-8">
          <div data-reveal>
            <Badge className="mb-5">Transparent Pricing · Zero Guesswork</Badge>
            <h2 className="font-serif text-4xl leading-tight text-[#F4F3EF] sm:text-6xl">
              Price your exact build in 30 seconds.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Pick your vehicle class, compare ceramic and PPF coverage, and see exact bay time
              before you ever step into the studio.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <MagneticButton>
                <Button asChild size="lg">
                  <Link href="/services">
                    Open Quote Builder
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </MagneticButton>
              <BookingDialog
                trigger={
                  <Button variant="outline" size="lg">
                    Schedule Inspection
                  </Button>
                }
              />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
