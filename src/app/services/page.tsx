import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import QuoteBuilder from '@/components/QuoteBuilder'
import Reveal from '@/components/Reveal'
import { FAQS, SERVICE_PACKAGES } from '@/lib/studio-data'

export const metadata: Metadata = {
  title: 'Services & Instant Quote Builder — KŌTA Auto Atelier',
  description:
    'Configure your paint correction, 9H ceramic coating, or self-healing PPF package and get instant transparent pricing and studio bay time.',
}

export default function ServicesPage() {
  return (
    <div className="bg-[#0B0B0D] pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mb-8">
          <Button asChild variant="ghost" size="sm" className="-ml-3">
            <Link href="/">
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Studio
            </Link>
          </Button>
        </div>

        <Reveal>
          <div data-reveal className="mb-14 max-w-2xl">
            <Badge className="mb-4">Services &amp; Live Quote Tool</Badge>
            <h1 className="font-serif text-4xl leading-tight text-[#F4F3EF] sm:text-6xl">
              Build your protection package.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
              Every price below reflects real studio labor, IR curing time, and ultrasonic panel
              verification. Customize your vehicle class and add-ons for an instant bay estimate.
            </p>
          </div>
        </Reveal>

        <QuoteBuilder />

        {/* Technical Specs Matrix */}
        <Reveal className="mt-28">
          <div data-reveal className="mb-8">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E06D3B]">
              Technical Comparison
            </span>
            <h2 className="mt-2 font-serif text-3xl text-[#F4F3EF] sm:text-4xl">
              Measured specifications by package.
            </h2>
          </div>

          <div
            data-reveal
            data-delay="0.1"
            className="overflow-x-auto rounded-2xl border border-white/10 bg-[#131316]"
          >
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                  <th className="px-6 py-4">Package</th>
                  <th className="px-6 py-4">Gloss Gain</th>
                  <th className="px-6 py-4">Contact Angle</th>
                  <th className="px-6 py-4">Cure / Bay Time</th>
                  <th className="px-6 py-4">Warranty</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {SERVICE_PACKAGES.map((pkg) => (
                  <tr key={pkg.id} className="transition-colors hover:bg-white/[0.02]">
                    <td className="px-6 py-4 font-medium text-[#F4F3EF]">{pkg.name}</td>
                    <td className="px-6 py-4 font-mono text-[#E06D3B]">{pkg.glossGain}</td>
                    <td className="px-6 py-4 font-mono text-[#D4D4D8]">{pkg.contactAngle}</td>
                    <td className="px-6 py-4 text-[#A1A1AA]">{pkg.cureTime}</td>
                    <td className="px-6 py-4 font-mono text-xs text-[#F4F3EF]">{pkg.warranty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* Detailing FAQ */}
        <Reveal className="mt-24 grid gap-10 lg:grid-cols-12">
          <div data-reveal className="lg:col-span-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E06D3B]">
              Common Questions
            </span>
            <h2 className="mt-2 font-serif text-3xl text-[#F4F3EF] sm:text-4xl">
              Before you drop off your keys.
            </h2>
          </div>
          <div data-reveal data-delay="0.1" className="lg:col-span-8">
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((faq, idx) => (
                <AccordionItem key={faq.q} value={`faq-${idx}`}>
                  <AccordionTrigger>{faq.q}</AccordionTrigger>
                  <AccordionContent>{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
