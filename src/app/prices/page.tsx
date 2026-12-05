import type { Metadata } from 'next'
import SiteFooter from '@/components/SiteFooter'
import SiteHeader from '@/components/SiteHeader'
import PriceTable from './PriceTable'

export const metadata: Metadata = {
  title: 'Price list',
  description: 'Dental treatment fees in Ethiopian birr at Damotas Speciality Dental Clinic, Addis Ababa.',
}

export default function PricesPage() {
  return (
    <>
      <SiteHeader />
      <main className="wrap py-12 lg:py-16">
        <p className="eyebrow">Price list</p>
        <h1 className="h2 mt-3">Treatment fees</h1>
        <PriceTable />
      </main>
      <SiteFooter />
    </>
  )
}
