/**
 * Home Page - NP Equities
 *
 * Hero with tagline, stats, approach pillars, and latest insights preview.
 */

import Link from 'next/link'
import HeroStat from '@/components/ui/HeroStat'
import ValuePillars from '@/components/ui/ValuePillars'
import { getFeaturedInsights } from '@/lib/mdx'
import styles from './page.module.css'

export const metadata = {
  title: 'Home',
}

const stats = [
  { value: 'Global', label: 'Relationship Network' },
  { value: 'Disciplined', label: 'Sector Focus' },
  { value: 'Long-Term', label: 'Value Orientation' },
]

const homePillars = [
  {
    title: 'Disciplined Sourcing',
    description:
      'We leverage deep industry relationships and proprietary research to identify high-quality investment opportunities in our target sectors.',
  },
  {
    title: 'Rigorous Diligence',
    description:
      'Our investment process combines quantitative analysis with on-the-ground operational assessment to surface risk and opportunity.',
  },
  {
    title: 'Value Creation',
    description:
      'We partner with management teams to drive sustainable growth through operational improvements, strategic initiatives, and capital discipline.',
  },
  {
    title: 'Responsible Stewardship',
    description:
      'We govern our investments with integrity, focusing on long-term value creation for all stakeholders.',
  },
]

export default async function HomePage() {
  const featuredInsights = await getFeaturedInsights(3)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'NP Equities',
    description:
      'A private investment platform focused on operational excellence and disciplined capital deployment across select sectors.',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://npequities.com',
    logo: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://npequities.com'}/logo.png`,
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'info@npequities.com',
      contactType: 'General Inquiries',
    },
    sameAs: [],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <HeroStat
        subheadline="NP Equities"
        headline="Backing Durable Value"
        description="We invest behind durable themes with operational rigor and long-term alignment."
        stats={stats}
      />

      <ValuePillars pillars={homePillars} title="How We Invest" />

      {/* Latest Insights */}
      {featuredInsights.length > 0 && (
        <section className={styles.insights}>
          <div className="container">
            <div className={styles.insightsHeader}>
              <h2 className={styles.insightsTitle}>Latest Insights</h2>
              <Link href="/insights" className={styles.viewAll}>
                View All Insights →
              </Link>
            </div>

            <div className={styles.insightsGrid}>
              {featuredInsights.map(insight => (
                <Link
                  key={insight.slug}
                  href={`/insights/${insight.slug}`}
                  className={styles.insightCard}
                >
                  <div className={styles.insightMeta}>
                    <span className={styles.insightType}>{insight.type}</span>
                    <span className={styles.insightDate}>
                      {new Date(insight.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                  <h3 className={styles.insightTitle}>{insight.title}</h3>
                  <p className={styles.insightSummary}>{insight.summary}</p>
                  <div className={styles.insightTags}>
                    {insight.tags.slice(0, 3).map(tag => (
                      <span key={tag} className={styles.tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
