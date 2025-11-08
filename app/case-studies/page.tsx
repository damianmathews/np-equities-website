/**
 * Case Studies Index Page - NP Equities
 *
 * Portfolio of representative transactions and value-creation examples.
 */

import Link from 'next/link'
import { getAllCaseStudies } from '@/lib/mdx'
import styles from './page.module.css'

export const metadata = {
  title: 'Case Studies',
  description:
    'Representative investment case studies showcasing our value-creation approach across sectors.',
}

export default async function CaseStudiesPage() {
  const caseStudies = await getAllCaseStudies()

  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <h1 className={styles.title}>Case Studies</h1>
          <p className={styles.description}>
            Representative examples of our investment approach and value-creation methodology.
            All information is provided for illustrative purposes only.
          </p>
        </div>
      </section>

      <section className={styles.content}>
        <div className="container">
          {caseStudies.length > 0 ? (
            <div className={styles.grid}>
              {caseStudies.map(study => (
                <Link
                  key={study.slug}
                  href={`/case-studies/${study.slug}`}
                  className={styles.card}
                >
                  <div className={styles.cardHeader}>
                    <span className={styles.sector}>{study.sector}</span>
                    <span className={styles.date}>
                      {new Date(study.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <h2 className={styles.cardTitle}>{study.title}</h2>
                  <p className={styles.cardSummary}>{study.summary}</p>
                  <div className={styles.valueCreation}>
                    <p className={styles.vcLabel}>Value Creation:</p>
                    <ul className={styles.vcList}>
                      {study.value_creation.slice(0, 3).map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <p>Case studies will be published here as transactions close and outcomes mature.</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
