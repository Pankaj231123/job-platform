'use client'

import HeroSection from '@/components/home/HeroSection'
import CategoryGrid from '@/components/home/CategoryGrid'
import FeaturedJobs from '@/components/home/FeaturedJobs'
import LatestJobs from '@/components/home/LatestJobs'
import CTASection from '@/components/home/CTASection'

export default function Home() {
  return (
    <div>
      <HeroSection />
      <CategoryGrid />
      <FeaturedJobs />
      <LatestJobs />
      <CTASection />
    </div>
  )
}
