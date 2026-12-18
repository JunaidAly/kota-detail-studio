'use client'

import { useMemo, useState } from 'react'
import { Check, Clock, Shield, Sparkles } from 'lucide-react'
import {
  SERVICE_ADDONS,
  SERVICE_PACKAGES,
  VEHICLE_SIZES,
  type VehicleSizeId,
} from '@/lib/studio-data'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import BookingDialog from '@/components/BookingDialog'
import { cn } from '@/lib/utils'

export default function QuoteBuilder() {
  const [sizeId, setSizeId] = useState<VehicleSizeId>('coupe')
  const [packageId, setPackageId] = useState<string>('ceramic')
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['glass'])

  const activeSize = VEHICLE_SIZES.find((s) => s.id === sizeId) ?? VEHICLE_SIZES[0]
  const activePackage = SERVICE_PACKAGES.find((p) => p.id === packageId) ?? SERVICE_PACKAGES[0]

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const estimate = useMemo(() => {
    const packagePrice = Math.round((activePackage.basePrice * activeSize.multiplier) / 10) * 10
    const addonItems = SERVICE_ADDONS.filter((a) => selectedAddons.includes(a.id))
    const addonsPrice = addonItems.reduce((sum, a) => sum + a.price, 0)
    const totalPrice = packagePrice + addonsPrice
    const totalHours =
      activePackage.baseHours +
      activeSize.extraHours +
      addonItems.reduce((sum, a) => sum + a.hours, 0)

    const bayDays =
      totalHours <= 6 ? 'Same-day turnaround' : `${Math.ceil(totalHours / 8)} studio days`

    return { packagePrice, addonItems, addonsPrice, totalPrice, totalHours, bayDays }
  }, [activePackage, activeSize, selectedAddons])

  const summaryString = `${activePackage.name} (${activeSize.label})${
    estimate.addonItems.length > 0
      ? ` + ${estimate.addonItems.map((a) => a.name).join(', ')}`
      : ''
  } — Est. $${estimate.totalPrice.toLocaleString()}`

  return (
    <div className="grid items-start gap-8 lg:grid-cols-12">
      {/* Left: Interactive configurator */}
      <div className="space-y-10 lg:col-span-8">
        {/* Step 1: Vehicle Size */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#E06D3B]">
              01 · Vehicle Class
            </span>
            <span className="text-xs text-[#A1A1AA]">{activeSize.examples}</span>
          </div>
          <Tabs value={sizeId} onValueChange={(v) => setSizeId(v as VehicleSizeId)}>
            <TabsList>
              {VEHICLE_SIZES.map((size) => (
                <TabsTrigger key={size.id} value={size.id}>
                  {size.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Step 2: Core Package */}
        <div>
          <span className="mb-4 block font-mono text-xs uppercase tracking-[0.18em] text-[#E06D3B]">
            02 · Core Protection Package
          </span>
          <div className="grid gap-4 sm:grid-cols-2">
            {SERVICE_PACKAGES.map((pkg) => {
              const isSelected = pkg.id === packageId
              const adjustedPrice = Math.round((pkg.basePrice * activeSize.multiplier) / 10) * 10

              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setPackageId(pkg.id)}
                  className={cn(
                    'group relative flex flex-col justify-between rounded-2xl border p-6 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E06D3B]',
                    isSelected
                      ? 'border-[#E06D3B] bg-[#181514] shadow-[0_0_30px_rgba(224,109,59,0.12)]'
                      : 'border-white/10 bg-[#131316] hover:border-white/25'
                  )}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-semibold text-[#F4F3EF]">{pkg.name}</h3>
                      {pkg.popular && <Badge>Most Chosen</Badge>}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">{pkg.tagline}</p>

                    <ul className="mt-5 space-y-2">
                      {pkg.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-[#D4D4D8]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E06D3B]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-baseline justify-between border-t border-white/10 pt-4">
                    <span className="font-mono text-2xl font-semibold text-[#F4F3EF]">
                      ${adjustedPrice.toLocaleString()}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                      {pkg.warranty}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Step 3: Add-Ons */}
        <div>
          <span className="mb-4 block font-mono text-xs uppercase tracking-[0.18em] text-[#E06D3B]">
            03 · Precision Add-Ons
          </span>
          <div className="grid gap-3 sm:grid-cols-2">
            {SERVICE_ADDONS.map((addon) => {
              const checked = selectedAddons.includes(addon.id)
              return (
                <div
                  key={addon.id}
                  onClick={() => toggleAddon(addon.id)}
                  className={cn(
                    'flex cursor-pointer items-start justify-between gap-4 rounded-2xl border p-4 transition-colors',
                    checked
                      ? 'border-[#E06D3B]/60 bg-[#181514]'
                      : 'border-white/10 bg-[#131316] hover:border-white/20'
                  )}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-[#F4F3EF]">{addon.name}</span>
                      <span className="font-mono text-xs text-[#E06D3B]">+${addon.price}</span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#A1A1AA]">{addon.description}</p>
                  </div>
                  <Switch
                    checked={checked}
                    onCheckedChange={() => toggleAddon(addon.id)}
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Toggle ${addon.name}`}
                  />
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Right: Sticky Instant Quote Summary */}
      <div className="lg:sticky lg:top-28 lg:col-span-4">
        <Card className="border-white/15 bg-[#131316]">
          <CardHeader>
            <div className="flex items-center justify-between">
              <Badge variant="secondary">Live Estimate</Badge>
              <span className="font-mono text-xs text-[#A1A1AA]">{activeSize.label}</span>
            </div>
            <CardTitle className="pt-2 font-serif text-3xl font-normal">
              ${estimate.totalPrice.toLocaleString()}
            </CardTitle>
            <CardDescription className="flex items-center gap-2 pt-1 font-mono text-xs text-[#F4A07B]">
              <Clock className="h-3.5 w-3.5" />
              {estimate.bayDays} ({estimate.totalHours} bay hrs)
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <Separator />
            <div className="space-y-2.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#D4D4D8]">{activePackage.name}</span>
                <span className="font-mono text-[#F4F3EF]">
                  ${estimate.packagePrice.toLocaleString()}
                </span>
              </div>

              {estimate.addonItems.map((addon) => (
                <div key={addon.id} className="flex items-center justify-between text-xs">
                  <span className="text-[#A1A1AA]">+ {addon.name}</span>
                  <span className="font-mono text-[#D4D4D8]">${addon.price}</span>
                </div>
              ))}
            </div>

            <Separator />

            <div className="space-y-2 rounded-xl bg-[#0B0B0D] p-3.5 text-xs text-[#A1A1AA]">
              <div className="flex items-center gap-2 text-[#F4F3EF]">
                <Shield className="h-3.5 w-3.5 text-[#E06D3B]" />
                <span>Includes complimentary ultrasonic paint depth audit</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-[#E06D3B]" />
                <span>No deposit required until in-person inspection</span>
              </div>
            </div>

            <BookingDialog
              prefillSummary={summaryString}
              trigger={
                <Button className="w-full" size="lg">
                  Lock In This Quote
                </Button>
              }
            />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
