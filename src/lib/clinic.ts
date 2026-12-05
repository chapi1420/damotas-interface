// Clinic facts, taken from the clinic's own website, price list and partner proposals.

export const clinic = {
  name: 'Damotas Speciality Dental Clinic',
  short: 'Damotas',
  tagline: 'It’s time to smile again',
  founded: 2010,
  units: 6,
  rating: 4.9,
  reviews: 241,
  address: {
    line1: 'Sengatera Traders Union Bldg., 4th floor',
    line2: 'Offices 402–419, Mexico',
    city: 'Addis Ababa, Ethiopia',
  },
  geo: { lat: 9.01425772934549, lng: 38.747696661705035 },
  phones: [
    { label: 'Mobile', display: '+251 953 51 51 51', tel: '+251953515151' },
    { label: 'Office', display: '+251 115 62 11 11', tel: '+251115621111' },
    { label: 'Mobile', display: '+251 933 22 30 30', tel: '+251933223030' },
  ],
  email: 'info@damotadentalclinic.com',
  telegram: 'https://t.me/DamotaDentalClinicBot',
  facebook: 'https://www.facebook.com/damotadental/',
  website: 'https://damotadentalclinic.com',
}

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${clinic.geo.lat},${clinic.geo.lng}`

/** Opening hours by JS weekday (0 = Sunday). Minutes from midnight, Addis Ababa time. */
export const hours: Record<number, { open: number; close: number } | null> = {
  0: null,
  1: { open: 8 * 60, close: 17 * 60 + 30 },
  2: { open: 8 * 60, close: 17 * 60 + 30 },
  3: { open: 8 * 60, close: 17 * 60 + 30 },
  4: { open: 8 * 60, close: 17 * 60 + 30 },
  5: { open: 8 * 60, close: 17 * 60 + 30 },
  6: { open: 8 * 60, close: 14 * 60 + 30 },
}

export const hoursRows = [
  { days: 'Monday – Friday', time: '08:00 – 17:30', weekdays: [1, 2, 3, 4, 5] },
  { days: 'Saturday', time: '08:00 – 14:30', weekdays: [6] },
  { days: 'Sunday', time: 'Closed', weekdays: [0] },
]

export type Dentist = {
  id: string
  name: string
  title: string
  areas: string[]
}

export const dentists: Dentist[] = [
  {
    id: 'abush',
    name: 'Dr. Abush Nadew Alemu',
    title: 'Senior Expert Dental Surgeon, GCOI Fellow · Owner & Medical Director',
    areas: ['Implants', 'Oral surgery', 'Restorative'],
  },
  {
    id: 'wondimu',
    name: 'Dr. Wondimu Jebessa',
    title: 'Consultant Oral & Maxillofacial Surgeon',
    areas: ['Maxillofacial surgery', 'Wisdom teeth', 'Trauma'],
  },
  {
    id: 'yosef',
    name: 'Dr. Yosef Sisay',
    title: 'Orthodontist · Assistant Professor',
    areas: ['Braces', 'Retainers', 'Interceptive orthodontics'],
  },
  {
    id: 'samrawit',
    name: 'Dr. Samrawit Sahlu',
    title: 'Dental Surgeon',
    areas: ['Check-ups', 'Fillings', 'Children'],
  },
]

export const teamCounts = [
  { n: 2, label: 'Maxillofacial surgeons' },
  { n: 1, label: 'Orthodontist' },
  { n: 3, label: 'General dental surgeons' },
  { n: 7, label: 'Dental nurses' },
]

export const partners = [
  'Ethiopian Airlines',
  'Ethiopian Electric Power',
  'Ethiopian Electric Utility',
  'Henner',
  'Nib Insurance',
  'Tsehay Bank',
  'Medhin Insurance',
  'SIM Ethiopia',
  'Ethiopian Construction Works Corp.',
]

/** What a patient can book online. Prices come from the clinic price list (ETB). */
export type Visit = {
  id: string
  name: string
  detail: string
  minutes: number
  from: number
  dentists: string[]
}

export const visits: Visit[] = [
  {
    id: 'consult',
    name: 'Consultation & check-up',
    detail: 'Exam, treatment plan, X-ray if needed',
    minutes: 30,
    from: 600,
    dentists: ['samrawit', 'abush', 'wondimu', 'yosef'],
  },
  {
    id: 'cleaning',
    name: 'Scaling & polishing',
    detail: 'Deep gum cleaning, stain and tartar removal',
    minutes: 45,
    from: 4000,
    dentists: ['samrawit', 'abush'],
  },
  {
    id: 'filling',
    name: 'Fillings',
    detail: 'Composite and glass-ionomer restorations',
    minutes: 45,
    from: 4000,
    dentists: ['samrawit', 'abush'],
  },
  {
    id: 'root-canal',
    name: 'Root canal treatment',
    detail: 'Anterior, premolar and molar; re-treatment',
    minutes: 60,
    from: 12000,
    dentists: ['abush', 'samrawit'],
  },
  {
    id: 'extraction',
    name: 'Extraction & wisdom teeth',
    detail: 'Simple, surgical and impacted teeth',
    minutes: 45,
    from: 2000,
    dentists: ['wondimu', 'abush'],
  },
  {
    id: 'braces',
    name: 'Braces & orthodontics',
    detail: 'Fixed and removable appliances, retainers',
    minutes: 30,
    from: 35000,
    dentists: ['yosef'],
  },
  {
    id: 'implant',
    name: 'Dental implants',
    detail: 'Single tooth to full-mouth reconstruction',
    minutes: 60,
    from: 102000,
    dentists: ['abush', 'wondimu'],
  },
  {
    id: 'crowns',
    name: 'Crowns, bridges & dentures',
    detail: 'Zirconia, E-max, metal-ceramic, flexible dentures',
    minutes: 45,
    from: 3300,
    dentists: ['abush', 'samrawit'],
  },
  {
    id: 'kids',
    name: 'Children’s dentistry',
    detail: 'Milk teeth, fillings, space maintainers',
    minutes: 30,
    from: 800,
    dentists: ['samrawit', 'yosef'],
  },
  {
    id: 'emergency',
    name: 'Toothache or emergency',
    detail: 'Pain, swelling, broken tooth, dry socket',
    minutes: 30,
    from: 800,
    dentists: ['samrawit', 'abush', 'wondimu'],
  },
]

export type PriceGroup = { id: string; name: string; items: [string, number][] }

export const priceList: PriceGroup[] = [
  {
    id: 'diagnostic',
    name: 'Diagnostics',
    items: [
      ['Dental consultation', 600],
      ['Study / working model', 2000],
    ],
  },
  {
    id: 'radiography',
    name: 'Radiography',
    items: [
      ['Periapical X-ray (IOPA)', 800],
      ['Panoramic X-ray (OPG)', 2000],
      ['CBCT', 3000],
    ],
  },
  {
    id: 'restorative',
    name: 'Restorative',
    items: [
      ['Temporary filling', 700],
      ['Composite filling', 5000],
      ['Composite build-up', 4000],
    ],
  },
  {
    id: 'endodontics',
    name: 'Endodontics',
    items: [
      ['Root canal treatment, anterior', 12000],
      ['Root canal treatment, premolar / molar', 12000],
      ['Root canal treatment, 2nd molar', 15000],
      ['Root canal re-treatment', 15000],
      ['Fiber post & core', 5000],
      ['Metal post & core', 5000],
      ['Root canal filling', 5000],
      ['Irrigation', 800],
      ['Medication', 1000],
    ],
  },
  {
    id: 'pediatric',
    name: 'Children',
    items: [
      ['Extraction, milk tooth', 800],
      ['Pulpotomy / pulpectomy', 10000],
      ['Pediatric filling', 4000],
      ['Space maintainer', 15000],
      ['Space regainer', 15000],
    ],
  },
  {
    id: 'periodontics',
    name: 'Gum treatment',
    items: [
      ['Deep gum treatment (scaling)', 4000],
      ['Polishing', 500],
      ['Root planing, full mouth', 40000],
      ['Root planing, per quadrant', 10000],
      ['Splinting', 5000],
    ],
  },
  {
    id: 'surgery',
    name: 'Oral surgery',
    items: [
      ['Extraction', 2000],
      ['Two- and three-root extraction', 2000],
      ['Surgical extraction', 5000],
      ['Wisdom tooth extraction', 3500],
      ['Disimpaction', 10000],
      ['Bone disimpaction', 13000],
      ['Apicectomy', 8000],
      ['Cystectomy', 8000],
      ['Simple cyst surgery', 5000],
      ['Big cyst surgery', 13000],
      ['Auto implant (re-implant)', 7000],
      ['Incision & drainage of abscess', 1000],
      ['Incisional biopsy', 5000],
      ['Flap incision', 7000],
      ['Frenectomy', 7000],
      ['Gingivectomy', 5000],
      ['Fibrotic tissue removal', 2000],
      ['Simple mandible fracture (immobilization)', 10000],
      ['Compound mandible fracture (immobilization)', 5000],
      ['Jaw fracture treatment, complete', 5000],
      ['Dento-alveolar bone fracture', 13000],
      ['Nasal bone fracture', 7000],
      ['Suturing', 500],
      ['Suture removal', 1500],
    ],
  },
  {
    id: 'prosthodontics',
    name: 'Crowns & dentures',
    items: [
      ['Zirconia crown', 20000],
      ['E-max crown', 20000],
      ['Metal-ceramic crown', 12000],
      ['Porcelain / ceramic replacement', 12000],
      ['Maryland crown', 5000],
      ['Acrylic, per unit', 3300],
      ['Acrylic, urgent, per unit', 4000],
      ['Zirconia, urgent, per unit', 1000],
      ['Flexible denture, per unit', 5000],
      ['Chrome-cobalt plate, per arch', 55000],
      ['Denture repair', 2000],
      ['Cementing crowns & bridges', 1500],
      ['Crown & bridge removal', 2500],
      ['Impression, alginate', 2000],
      ['Impression, silicone', 3500],
      ['Obturator', 5000],
    ],
  },
  {
    id: 'orthodontics',
    name: 'Orthodontics',
    items: [
      ['Orthodontic treatment, adult (per jaw)', 40000],
      ['Orthodontic treatment, complex case (per jaw)', 45000],
      ['Orthodontic treatment, child (per jaw)', 35000],
      ['Ortho follow-up', 4000],
      ['Ortho mini implant', 10000],
      ['Bracket removal', 3500],
      ['Canine exposure', 13000],
      ['Elastics', 1000],
      ['Expansion screw', 15000],
      ['Hawley retainer', 10000],
      ['Retainer, plastic', 5000],
      ['Retainer, fixed', 7000],
      ['MEAW wire', 8000],
      ['Multi-loop, per arch', 3000],
      ['Tongue guard', 15000],
    ],
  },
  {
    id: 'implants',
    name: 'Implants & grafts',
    items: [
      ['Implant', 102000],
      ['Screw-retained zirconia crown', 30000],
      ['Bone graft, 1 cc', 17000],
      ['Bone graft, 2 cc', 20000],
      ['Graft membrane', 20000],
      ['Sinus lift', 8000],
      ['Night guard', 7000],
      ['Dentine desensitizer', 700],
    ],
  },
  {
    id: 'emergency',
    name: 'Emergency',
    items: [
      ['Emergency treatment', 800],
      ['Dry socket management', 800],
      ['Post-extraction care', 800],
      ['Diclofenac injection', 500],
      ['Tramadol injection', 500],
    ],
  },
]

export const priceNotes = [
  'Prices are indicative and may vary with case complexity.',
  'Infection control, sterilization and consumables are included.',
  'Advanced techniques or materials may cost more, only with your consent.',
]

export const etb = (n: number) => n.toLocaleString('en-US')

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
export const asset = (path: string) => `${BASE}${path}`
