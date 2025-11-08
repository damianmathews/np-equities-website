import { MetadataRoute } from 'next'
import { getAllInsights, getAllCaseStudies } from '@/lib/mdx'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://npequities.com'

  // Static pages
  const staticPages = [
    '',
    '/approach',
    '/investment-themes',
    '/team',
    '/insights',
    '/case-studies',
    '/contact',
    '/legal/privacy',
    '/legal/terms',
    '/legal/disclosures',
  ].map(route => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }))

  // Dynamic insights
  const insights = await getAllInsights()
  const insightPages = insights.map(insight => ({
    url: `${baseUrl}/insights/${insight.slug}`,
    lastModified: new Date(insight.date),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  // Dynamic case studies
  const caseStudies = await getAllCaseStudies()
  const caseStudyPages = caseStudies.map(study => ({
    url: `${baseUrl}/case-studies/${study.slug}`,
    lastModified: new Date(study.date),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...staticPages, ...insightPages, ...caseStudyPages]
}
