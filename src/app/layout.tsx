import type { Metadata } from 'next'
import { Instrument_Serif, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import SmoothScroll from '@/components/SmoothScroll'
import ScrollProgress from '@/components/ScrollProgress'
import Navbar from '@/components/Navbar'
import FooterReveal from '@/components/FooterReveal'

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'KŌTA Auto Atelier — Paint Correction, 9H Ceramic & PPF Studio',
  description:
    'Boutique automotive detailing studio specializing in ultrasonic paint mapping, multi-stage paint correction, IR-cured 9H ceramic coatings, and self-healing PPF.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans">
        <SmoothScroll>
          <ScrollProgress />
          <Navbar />
          {/* Recipe R11: main carries z-10 and bottom margin on desktop to uncover fixed footer */}
          <main className="relative z-10 bg-[#0B0B0D] md:mb-[520px]">{children}</main>
          <FooterReveal />
        </SmoothScroll>
      </body>
    </html>
  )
}
