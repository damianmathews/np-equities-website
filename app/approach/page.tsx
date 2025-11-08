/**
 * Approach Page - NP Equities
 *
 * Investment philosophy and value-creation methodology.
 * Four pillars: Sourcing Discipline, Diligence Depth, Value Creation, Responsible Stewardship.
 */

import HeroStat from '@/components/ui/HeroStat'
import ValuePillars from '@/components/ui/ValuePillars'
import Disclaimer from '@/components/ui/Disclaimer'
import styles from './page.module.css'

export const metadata = {
  title: 'Approach',
  description:
    'Our investment approach combines disciplined sourcing, rigorous diligence, operational value creation, and responsible stewardship.',
}

const pillars = [
  {
    title: 'Sourcing Discipline',
    description:
      'We focus our efforts on sectors where we have developed deep domain expertise and cultivated proprietary deal flow. Our sourcing combines systematic market mapping with long-standing industry relationships to identify opportunities early, often before they reach competitive auction processes.',
  },
  {
    title: 'Diligence Depth',
    description:
      'Our diligence process integrates financial analysis, commercial assessment, and operational diagnostics. We conduct rigorous on-site evaluations, engage directly with management teams, customers, and suppliers, and employ independent industry experts to pressure-test our investment thesis from multiple angles.',
  },
  {
    title: 'Value-Creation Playbook',
    description:
      'We work collaboratively with management to execute value-creation plans focused on operational excellence, strategic repositioning, and capital efficiency. Our playbook emphasizes revenue optimization, cost discipline, technology enablement, and talent development—each tailored to the specific needs of the business.',
  },
  {
    title: 'Responsible Stewardship',
    description:
      'We govern our portfolio companies with integrity and transparency, balancing growth ambitions with prudent risk management. We are committed to fostering cultures that prioritize safety, compliance, diversity, and environmental responsibility, ensuring our investments create value for all stakeholders over the long term.',
  },
]

export default function ApproachPage() {
  return (
    <>
      <HeroStat
        headline="Our Approach"
        description="We invest with conviction, discipline, and a focus on operational fundamentals. Our methodology is built on four core pillars that guide every investment decision."
      />

      <ValuePillars pillars={pillars} title="Investment Philosophy" />

      {/* Additional Principles */}
      <section className={styles.principles}>
        <div className="container">
          <div className={styles.principlesContent}>
            <h2 className={styles.principlesTitle}>Guiding Principles</h2>

            <div className={styles.principlesGrid}>
              <div className={styles.principle}>
                <h3 className={styles.principleTitle}>Sector Focus</h3>
                <p className={styles.principleText}>
                  We concentrate our efforts in sectors where we have built institutional knowledge
                  and operational expertise. This focused approach allows us to assess opportunities
                  more accurately and add value more effectively post-acquisition.
                </p>
              </div>

              <div className={styles.principle}>
                <h3 className={styles.principleTitle}>Long-Term Orientation</h3>
                <p className={styles.principleText}>
                  We are patient capital providers. Our investment horizon allows management teams
                  to pursue strategic initiatives without the pressure of artificial exit timelines.
                  We believe sustainable value creation requires time, focus, and alignment.
                </p>
              </div>

              <div className={styles.principle}>
                <h3 className={styles.principleTitle}>Partnership Mindset</h3>
                <p className={styles.principleText}>
                  We view ourselves as true partners to management teams—not passive financial
                  sponsors. We contribute operational insights, strategic counsel, and access to our
                  network while respecting the expertise and autonomy of those who run the business
                  day to day.
                </p>
              </div>

              <div className={styles.principle}>
                <h3 className={styles.principleTitle}>Risk-Aware Underwriting</h3>
                <p className={styles.principleText}>
                  We underwrite investments with a balanced view of risk and return. We favor
                  businesses with defensible market positions, recurring revenue streams, and strong
                  unit economics. We avoid excessive leverage and prioritize downside protection in
                  our capital structures.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <Disclaimer />
      </div>
    </>
  )
}
