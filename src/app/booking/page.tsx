import type { Metadata } from 'next'
import SiteHeader from '@/components/SiteHeader'
import BookingFlow from './BookingFlow'

export const metadata: Metadata = {
  title: 'Book an appointment',
  description: 'Choose a treatment, dentist and time at Damotas Speciality Dental Clinic, Addis Ababa.',
}

export default function BookingPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <BookingFlow />
      </main>
    </>
  )
}
