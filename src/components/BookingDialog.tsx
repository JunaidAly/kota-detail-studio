'use client'

import { useState } from 'react'
import { CalendarCheck2, CheckCircle2, Sparkles } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface BookingDialogProps {
  trigger: React.ReactNode
  prefillSummary?: string
}

export default function BookingDialog({ trigger, prefillSummary }: BookingDialogProps) {
  const [open, setOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [vehicle, setVehicle] = useState('')
  const [preferredDate, setPreferredDate] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const resetAndClose = (nextOpen: boolean) => {
    setOpen(nextOpen)
    if (!nextOpen) {
      setTimeout(() => setSubmitted(false), 200)
    }
  }

  return (
    <Dialog open={open} onOpenChange={resetAndClose}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        {submitted ? (
          <div className="flex flex-col items-center py-6 text-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#E06D3B]/15 text-[#E06D3B]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <DialogTitle className="mb-2">Bay Request Received</DialogTitle>
            <DialogDescription className="max-w-sm">
              Thanks, {name || 'there'}. Our lead technician will text {phone || 'you'} within 2
              business hours to confirm your inspection slot
              {vehicle ? ` for your ${vehicle}` : ''}.
            </DialogDescription>
            <Button className="mt-6" onClick={() => resetAndClose(false)}>
              Back to Studio
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <div className="mb-2 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#E06D3B]/30 bg-[#E06D3B]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#F4A07B]">
                <Sparkles className="h-3 w-3" />
                By Appointment · 4 Climate-Controlled Bays
              </div>
              <DialogTitle>Reserve a Studio Bay</DialogTitle>
              <DialogDescription>
                Lock in a complimentary 15-minute paint depth audit and confirm your drop-off date.
              </DialogDescription>
            </DialogHeader>

            {prefillSummary && (
              <div className="rounded-xl border border-[#E06D3B]/30 bg-[#E06D3B]/10 p-3.5 text-xs text-[#F4F3EF]">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#F4A07B]">
                  Selected Build
                </span>
                <p className="mt-1 font-medium">{prefillSummary}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-2 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="booking-name">Full Name</Label>
                  <Input
                    id="booking-name"
                    required
                    placeholder="Alex Mercer"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="booking-phone">Mobile / SMS</Label>
                  <Input
                    id="booking-phone"
                    required
                    type="tel"
                    placeholder="(512) 555-0194"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="booking-vehicle">Year / Make / Model</Label>
                  <Input
                    id="booking-vehicle"
                    required
                    placeholder="2024 Porsche 911 GTS"
                    value={vehicle}
                    onChange={(e) => setVehicle(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="booking-date">Preferred Drop-Off</Label>
                  <Input
                    id="booking-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                  />
                </div>
              </div>

              <Button type="submit" className="mt-2 w-full" size="lg">
                <CalendarCheck2 className="h-4 w-4" />
                Request Studio Slot
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
