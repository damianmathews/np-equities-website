/**
 * Investment Themes Page - NP Equities
 *
 * Sector focus areas with neutral, compliance-aware copy.
 * Three themes: Industrial Technology, Business & IT Services, Consumer Health & Wellness.
 */

import HeroStat from '@/components/ui/HeroStat'
import ThemesGrid from '@/components/ui/ThemesGrid'
import Disclaimer from '@/components/ui/Disclaimer'

export const metadata = {
  title: 'Investment Themes',
  description:
    'We focus on sectors where we have built deep domain expertise: Industrial Technology, Business & IT Services, and Consumer Health & Wellness.',
}

const themes = [
  {
    title: 'Industrial Technology',
    icon: '⚙️',
    description:
      'We invest in companies providing mission-critical automation, specialty components, and engineered services to industrial end markets. We seek businesses with technical moats, recurring revenue, and opportunities to enhance operational efficiency through digitization and process improvement.',
    examples: [
      'Industrial automation and controls',
      'Specialty engineered components',
      'Testing, inspection, and certification services',
      'Precision manufacturing and tooling',
    ],
  },
  {
    title: 'Business & IT Services',
    icon: '💼',
    description:
      'We target technology-enabled service providers and vertical software platforms serving businesses. Our focus is on companies with high customer retention, scalable delivery models, and defensible niches within fragmented markets. We value businesses that solve workflow pain points and improve client productivity.',
    examples: [
      'Vertical SaaS and workflow automation',
      'IT services and managed solutions',
      'Data and analytics platforms',
      'Compliance and regulatory technology',
    ],
  },
  {
    title: 'Consumer Health & Wellness',
    icon: '🏥',
    description:
      'We invest in brands and service providers addressing durable consumer needs in health, wellness, and personal care. We favor businesses with strong channel diversity, loyal customer bases, and credible product efficacy. We avoid fad-driven categories and prioritize companies with sustainable competitive advantages.',
    examples: [
      'Health and wellness brands',
      'Personal care and beauty products',
      'Specialty nutrition and supplements',
      'Healthcare services and facilities',
    ],
  },
]

export default function InvestmentThemesPage() {
  return (
    <>
      <HeroStat
        headline="Investment Themes"
        description="We concentrate our efforts in sectors where we have developed institutional knowledge, operational expertise, and proprietary deal flow. Our focused approach enables us to assess opportunities with precision and drive value creation with confidence."
      />

      <ThemesGrid
        themes={themes}
        title="Sector Focus"
        subtitle="Three core themes guide our investment activity. Within each theme, we prioritize businesses with defensible market positions, recurring revenue, and clear paths to operational improvement."
      />

      <div className="container">
        <Disclaimer />
      </div>
    </>
  )
}
