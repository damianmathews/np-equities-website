import { notFound } from 'next/navigation'
import Link from 'next/link'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { getCaseStudyBySlug, getAllCaseStudies } from '@/lib/mdx'
import Disclaimer from '@/components/ui/Disclaimer'
import styles from './page.module.css'

export async function generateStaticParams() {
  const caseStudies = await getAllCaseStudies()
  return caseStudies.map(study => ({ slug: study.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const study = await getCaseStudyBySlug(slug)
  if (!study) return { title: 'Case Study Not Found' }
  return { title: study.frontmatter.title, description: study.frontmatter.summary }
}

export default async function CaseStudyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const study = await getCaseStudyBySlug(slug)
  if (!study) notFound()

  const { frontmatter, content } = study

  return (
    <article className={styles.article}>
      <div className="container">
        <div className={styles.breadcrumb}>
          <Link href="/case-studies" className={styles.breadcrumbLink}>
            ← Back to Case Studies
          </Link>
        </div>

        <header className={styles.header}>
          <div className={styles.meta}>
            <span className={styles.sector}>{frontmatter.sector}</span>
            <span className={styles.date}>{new Date(frontmatter.date).getFullYear()}</span>
          </div>
          <h1 className={styles.title}>{frontmatter.title}</h1>
          <p className={styles.summary}>{frontmatter.summary}</p>
        </header>

        <div className={styles.sections}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Situation</h2>
            <p className={styles.sectionText}>{frontmatter.situation}</p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Investment Thesis</h2>
            <p className={styles.sectionText}>{frontmatter.thesis}</p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Value Creation</h2>
            <ul className={styles.vcList}>
              {frontmatter.value_creation.map((item, idx) => (
                <li key={idx} className={styles.vcItem}>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Outcome</h2>
            <p className={styles.sectionText}>{frontmatter.outcome}</p>
          </section>
        </div>

        <div className={styles.content}>
          <MDXRemote source={content} />
        </div>

        <Disclaimer />
      </div>
    </article>
  )
}
