/**
 * HeroStat Component - NP Equities
 *
 * Hero section with headline, supporting copy, and 2-3 neutral stats.
 * Designed to emulate the authority of top-tier PE firms.
 */

import styles from './HeroStat.module.css'

interface Stat {
  label: string
  value: string
}

interface HeroStatProps {
  headline: string
  subheadline?: string
  description: string
  stats?: Stat[]
}

export default function HeroStat({ headline, subheadline, description, stats }: HeroStatProps) {
  return (
    <section className={styles.hero}>
      <div className="container">
        <div className={styles.content}>
          {subheadline && <p className={styles.subheadline}>{subheadline}</p>}
          <h1 className={styles.headline}>{headline}</h1>
          <p className={styles.description}>{description}</p>

          {stats && stats.length > 0 && (
            <div className={styles.statsGrid}>
              {stats.map((stat, index) => (
                <div key={index} className={styles.stat}>
                  <div className={styles.statValue}>{stat.value}</div>
                  <div className={styles.statLabel}>{stat.label}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
