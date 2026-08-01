import Hero from '../components/home/Hero'
import ServiceCards from '../components/home/ServiceCards'
import LanguagePrograms from '../components/home/LanguagePrograms'
import PartnerSection from '../components/home/PartnerSection'
import ReviewsCarousel from '../components/home/ReviewsCarousel'

export default function Home() {
  return (
    <>
      <Hero />
      <ServiceCards />
      <LanguagePrograms />
      <PartnerSection />
      <ReviewsCarousel />
    </>
  )
}
