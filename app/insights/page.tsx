/**
 * Insights Index Page - NP Equities
 *
 * Editorial hub with filters by type and tags.
 * Emulates the insights/newsroom structure of top-tier PE firms.
 */

import { getAllInsights, getAllTags } from '@/lib/mdx'
import InsightsFilter from './InsightsFilter'
import styles from './page.module.css'

export const metadata = {
  title: 'News & Insights',
  description:
    'Perspectives, market insights, and firm updates from NP Equities. Thought leadership on private equity, operational excellence, and value creation.',
}

export default async function InsightsPage() {
  const insights = await getAllInsights()
  const tags = getAllTags()

  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <h1 className={styles.title}>News & Insights</h1>
          <p className={styles.description}>
            Perspectives on private equity, operational excellence, and value creation across our
            sectors of focus.
          </p>
        </div>
      </section>

      <section className={styles.content}>
        <div className="container">
          <InsightsFilter insights={insights} tags={tags} />
        </div>
      </section>
    </>
  )
}
