export type VehicleSizeId = 'coupe' | 'suv' | 'exotic'

export interface VehicleSize {
  id: VehicleSizeId
  label: string
  examples: string
  multiplier: number
  extraHours: number
}

export interface ServicePackage {
  id: string
  name: string
  tagline: string
  basePrice: number
  baseHours: number
  warranty: string
  glossGain: string
  contactAngle: string
  cureTime: string
  popular?: boolean
  highlights: string[]
}

export interface ServiceAddon {
  id: string
  name: string
  description: string
  price: number
  hours: number
}

export const VEHICLE_SIZES: VehicleSize[] = [
  {
    id: 'coupe',
    label: 'Coupe / Sedan',
    examples: '911, M3, Model 3, Taycan',
    multiplier: 1,
    extraHours: 0,
  },
  {
    id: 'suv',
    label: 'SUV / Truck',
    examples: 'Cayenne, R1S, Defender, G-Class',
    multiplier: 1.22,
    extraHours: 3,
  },
  {
    id: 'exotic',
    label: 'Exotic / Track',
    examples: 'GT3 RS, 296 GTB, 750S, Huracan',
    multiplier: 1.35,
    extraHours: 4,
  },
]

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'maintenance',
    name: 'Studio Reset Detail',
    tagline: 'Precision decon wash, SiO2 topper, and matte interior refresh.',
    basePrice: 280,
    baseHours: 4,
    warranty: '6-month sealant',
    glossGain: '+12 GU',
    contactAngle: '105 deg',
    cureTime: 'Same day',
    highlights: [
      'pH-neutral snow foam & two-bucket contact wash',
      'Iron & tar chemical decontamination',
      'Wheel barrels, calipers, and fender liners',
      'Steam-sanitized leather, Alcantara & matte trim',
    ],
  },
  {
    id: 'correction',
    name: 'Two-Stage Paint Correction',
    tagline: 'Removes 85–95% of swirl marks, haze, and dealer wash marring.',
    basePrice: 890,
    baseHours: 14,
    warranty: '2-year SiO2 coat',
    glossGain: '+34 GU',
    contactAngle: '112 deg',
    cureTime: '24 hrs',
    highlights: [
      'Panel-by-panel ultrasonic clear coat thickness map',
      'Heavy cut compounding + jeweling rotary polish',
      'IPA panel wipe under 4500K/6500K Scangrip lighting',
      'Includes single-layer ceramic sealant protection',
    ],
  },
  {
    id: 'ceramic',
    name: '9H Ceramic Shield',
    tagline: 'Two-stage correction locked beneath dual-layer 9H glass matrix.',
    basePrice: 1490,
    baseHours: 24,
    warranty: '7-year recorded',
    glossGain: '+38 GU',
    contactAngle: '118 deg',
    cureTime: '36 hrs IR-cured',
    popular: true,
    highlights: [
      'Full two-stage machine paint correction included',
      'Dual-layer 9H ceramic coating cured with IR lamps',
      'Trim, headlights, and exhaust tips coated',
      'Annual complimentary inspection & decon wash',
    ],
  },
  {
    id: 'ppf',
    name: 'Track-Pack Self-Healing PPF',
    tagline: '8-mil optically clear urethane film on all high-impact zones.',
    basePrice: 2450,
    baseHours: 32,
    warranty: '10-year film',
    glossGain: '+28 GU',
    contactAngle: '115 deg',
    cureTime: '48 hrs bay rest',
    highlights: [
      'Full hood, front bumper, fenders, mirrors & rocker panels',
      'Wrapped edges wherever panel geometry allows',
      'Heat-activated self-healing topcoat for rock chips',
      'Topped with PPF-specific hydrophobic ceramic layer',
    ],
  },
]

export const SERVICE_ADDONS: ServiceAddon[] = [
  {
    id: 'wheels',
    name: 'Wheel-Off Ceramic Coat',
    description: 'Wheels removed, barrels deep-cleaned, faces & brake calipers coated.',
    price: 340,
    hours: 3,
  },
  {
    id: 'glass',
    name: 'Hydrophobic Glass System',
    description: 'Machine-polished windshield & side glass sealed for rain shedding at 35 mph.',
    price: 160,
    hours: 1.5,
  },
  {
    id: 'interior',
    name: 'Leather & Alcantara Shield',
    description: 'Matte UV & dye-transfer barrier for seats, steering wheel, and bolsters.',
    price: 290,
    hours: 2.5,
  },
  {
    id: 'engine',
    name: 'Engine Bay Vapor Detail',
    description: 'Dry-vapor degreasing and satin anti-static carbon/plastic dressing.',
    price: 140,
    hours: 1.5,
  },
]

export const PROCESS_STAGES = [
  {
    step: '01',
    label: 'DIAGNOSTIC AUDIT',
    title: 'Ultrasonic paint mapping before a pad ever touches clear coat.',
    description:
      'Every vehicle enters Bay 1 under color-calibrated Scangrip inspection arrays. We log 40+ micron readings across every panel to identify thin factory clear coat, repaints, and deep RIDS before selecting pad and compound combinations.',
    metricLabel: 'CLEAR COAT TOLERANCE',
    metricValue: '±1.5 µm',
    image: '/images/hero-coupe.jpg',
    imageAlt: 'Dark metallic coupe parked inside KOTA detailing studio under overhead light strips',
  },
  {
    step: '02',
    label: 'OPTICAL CORRECTION',
    title: 'Multi-stage machine jeweling for distortion-free reflection.',
    description:
      'Instead of hiding defects with oily glazes, we level microscopic clear-coat valleys with low-heat rotary and dual-action passes. Between stages, every panel is stripped with isopropyl alcohol so only true optical clarity remains.',
    metricLabel: 'TARGET GLOSS READING',
    metricValue: '98 GU',
    image: '/images/craft-polish.jpg',
    imageAlt: 'Detailer wearing black nitrile gloves polishing a glossy black fender under studio lighting',
  },
  {
    step: '03',
    label: 'MOLECULAR PROTECTION',
    title: 'IR-cured 9H ceramic & matte interior preservation.',
    description:
      'Once corrected, paint is locked under cross-linked SiO2 ceramic or 8-mil self-healing PPF inside a climate-controlled, dust-filtered bay. Interiors receive dry-vapor sanitization and zero-grease OEM matte protection.',
    metricLabel: 'WATER CONTACT ANGLE',
    metricValue: '118°',
    image: '/images/ceramic-beading.jpg',
    imageAlt: 'Tight crystalline water beads resting on a dark ceramic-coated car hood',
  },
]

export const TESTIMONIALS = [
  {
    quote:
      'Picked up my 911 with dealer-installed swirls all over the hood. KOTA sent me the full micron chart before touching it—now the metallic flake looks deeper than factory delivery.',
    owner: 'Marcus Vance',
    vehicle: '2024 Porsche 911 Carrera GTS',
    service: '9H Ceramic Shield + Wheel-Off',
  },
  {
    quote:
      'The quote builder gave me the exact price and bay time upfront, and the final invoice matched to the dollar. Zero upsell pressure, just obsessive craft.',
    owner: 'Elena Rostova',
    vehicle: '2025 Rivian R1S Tri-Max',
    service: 'Track-Pack PPF + Glass System',
  },
  {
    quote:
      'My Alcantara wheel and carbon buckets looked tired after two track seasons. They brought back the exact factory matte texture without any shiny silicone residue.',
    owner: 'Devon Alverez',
    vehicle: '2023 BMW M3 Competition',
    service: 'Two-Stage Correction + Interior Shield',
  },
]

export const FAQS = [
  {
    q: 'Should I choose Ceramic Coating or PPF?',
    a: 'PPF (Paint Protection Film) is an 8-mil urethane barrier that absorbs rock chips and road rash. Ceramic Coating bonds chemically to paint (or over PPF) to deliver extreme gloss, UV resistance, and effortless washing. For highway or track cars, we recommend Track-Pack PPF on the front clip paired with 9H Ceramic over the entire vehicle.',
  },
  {
    q: 'How long do you need my car in the studio?',
    a: 'A Studio Reset Detail finishes the same day (4–6 hours). Two-Stage Paint Correction takes 2 days, while 9H Ceramic Shield or Track-Pack PPF requires 2–4 days so coatings can cross-link under our infrared curing lamps in a dust-controlled bay.',
  },
  {
    q: 'Does paint correction safely preserve my factory clear coat?',
    a: 'Yes. We measure every panel with an ultrasonic paint depth gauge before polishing. A typical two-stage correction removes only 2 to 4 microns out of a 40–60 micron factory clear coat, leaving decades of safe depth intact.',
  },
  {
    q: 'How do I wash my car after a ceramic coating?',
    a: 'Avoid tunnel brush washes completely. A touchless pre-rinse and pH-neutral hand wash every 2–3 weeks takes half the usual time because dirt cannot bond to the hydrophobic surface. Every 9H Ceramic Shield also includes a complimentary annual inspection wash.',
  },
]
