'use client'

/**
 * InsightsFilter Component - NP Equities
 *
 * Client-side filtering for insights by type and tags.
 */

import { useState, useMemo } from 'react'
import Link from 'next/link'
import type { InsightFrontmatter, InsightType } from '@/types/content'
import styles from './page.module.css'

interface InsightsFilterProps {
  insights: InsightFrontmatter[]
  tags: string[]
}

const insightTypes: (InsightType | 'All')[] = [
  'All',
  'Market Insight',
  'Firm Update',
  'Perspective',
  'Press Release',
]

export default function InsightsFilter({ insights, tags }: InsightsFilterProps) {
  const [selectedType, setSelectedType] = useState<InsightType | 'All'>('All')
  const [selectedTag, setSelectedTag] = useState<string>('All')

  const filteredInsights = useMemo(() => {
    let filtered = insights

    if (selectedType !== 'All') {
      filtered = filtered.filter(insight => insight.type === selectedType)
    }

    if (selectedTag !== 'All') {
      filtered = filtered.filter(insight => insight.tags.includes(selectedTag))
    }

    return filtered
  }, [insights, selectedType, selectedTag])

  return (
    <>
      {/* Filters */}
      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Type:</label>
          <div className={styles.filterButtons}>
            {insightTypes.map(type => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`${styles.filterBtn} ${selectedType === type ? styles.active : ''}`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Tag:</label>
          <select
            value={selectedTag}
            onChange={e => setSelectedTag(e.target.value)}
            className={styles.filterSelect}
          >
            <option value="All">All Tags</option>
            {tags.map(tag => (
              <option key={tag} value={tag}>
                {tag}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results count */}
      <p className={styles.resultsCount}>
        {filteredInsights.length} {filteredInsights.length === 1 ? 'insight' : 'insights'}
      </p>

      {/* Insights grid */}
      {filteredInsights.length > 0 ? (
        <div className={styles.grid}>
          {filteredInsights.map(insight => (
            <Link key={insight.slug} href={`/insights/${insight.slug}`} className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.type}>{insight.type}</span>
                <span className={styles.date}>
                  {new Date(insight.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
              </div>
              <h2 className={styles.cardTitle}>{insight.title}</h2>
              <p className={styles.cardSummary}>{insight.summary}</p>
              <div className={styles.cardTags}>
                {insight.tags.slice(0, 3).map(tag => (
                  <span key={tag} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <p>No insights found matching your filters.</p>
        </div>
      )}
    </>
  )
}
