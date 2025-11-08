/**
 * ValuePillars Component - NP Equities
 *
 * Four-pillar approach display: Sourcing, Diligence, Value Creation, Governance.
 * Clean, icon-optional design.
 */

import styles from './ValuePillars.module.css'

interface Pillar {
  title: string
  description: string
  icon?: string
}

interface ValuePillarsProps {
  pillars: Pillar[]
  title?: string
}

export default function ValuePillars({ pillars, title = 'Our Approach' }: ValuePillarsProps) {
  return (
    <section className={styles.section}>
      <div className="container">
        <h2 className={styles.title}>{title}</h2>
        <div className={styles.grid}>
          {pillars.map((pillar, index) => (
            <div key={index} className={styles.pillar}>
              <div className={styles.pillarHeader}>
                {pillar.icon && <div className={styles.icon}>{pillar.icon}</div>}
                <h3 className={styles.pillarTitle}>{pillar.title}</h3>
              </div>
              <p className={styles.pillarDescription}>{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
