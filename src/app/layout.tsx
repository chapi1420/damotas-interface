import type { Metadata, Viewport } from 'next'
import { Public_Sans, Source_Serif_4 } from 'next/font/google'
import './globals.css'

const sans = Public_Sans({ subsets: ['latin'], variable: '--font-sans' })
const serif = Source_Serif_4({ subsets: ['latin'], variable: '--font-serif', weight: ['500', '600'] })

export const metadata: Metadata = {
  title: {
    default: 'Damotas Speciality Dental Clinic · Addis Ababa',
    template: '%s · Damotas Dental',
  },
  description:
    'Specialist dental care in Addis Ababa since 2010: implants, oral and maxillofacial surgery, orthodontics, root canals and family dentistry. Book an appointment online.',
}

export const viewport: Viewport = { themeColor: '#0c2340' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  )
}
