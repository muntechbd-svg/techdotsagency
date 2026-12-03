import { useEffect } from 'react'
import Hero from '@/components/home/Hero'
import StatsBar from '@/components/home/StatsBar'
import Services from '@/components/home/Services'
import WhyProcess from '@/components/home/WhyProcess'
import Work from '@/components/home/Work'
import BlogPreview from '@/components/home/BlogPreview'
import Consultation from '@/components/home/Consultation'

export default function HomePage() {
  useEffect(() => {
    document.title = 'Tech Dots — Digital Marketing Agency in Dhaka | We Help You To Grow'
  }, [])

  return (
    <>
      <Hero />
      <StatsBar />
      <Services />
      <WhyProcess />
      <Work />
      <BlogPreview />
      <Consultation />
    </>
  )
}
