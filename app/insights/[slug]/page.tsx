/**
 * Insight Detail Page - NP Equities
 *
 * Individual insight article with MDX rendering and structured data.
 */

import { notFound } from 'next/navigation'
import Link from 'next/link'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { getInsightBySlug, getAllInsights } from '@/lib/mdx'
import Disclaimer from '@/components/ui/Disclaimer'
import styles from './page.module.css'

export async function generateStaticParams() {
  const insights = await getAllInsights()
  return insights.map(insight => ({
    slug: insight.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const insight = await getInsightBySlug(slug)

  if (!insight) {
    return {
      title: 'Insight Not Found',
    }
  }

  return {
    title: insight.frontmatter.title,
    description: insight.frontmatter.summary,
    openGraph: {
      title: insight.frontmatter.title,
      description: insight.frontmatter.summary,
      type: 'article',
      publishedTime: insight.frontmatter.date,
      tags: insight.frontmatter.tags,
    },
  }
}

export default async function InsightDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const insight = await getInsightBySlug(slug)

  if (!insight) {
    notFound()
  }

  const { frontmatter, content } = insight

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: frontmatter.title,
    description: frontmatter.summary,
    datePublished: frontmatter.date,
    author: {
      '@type': 'Organization',
      name: 'NP Equities',
    },
    publisher: {
      '@type': 'Organization',
      name: 'NP Equities',
    },
    keywords: frontmatter.tags.join(', '),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className={styles.article}>
        <div className="container">
          <div className={styles.breadcrumb}>
            <Link href="/insights" className={styles.breadcrumbLink}>
              ← Back to Insights
            </Link>
          </div>

          <header className={styles.header}>
            <div className={styles.meta}>
              <span className={styles.type}>{frontmatter.type}</span>
              <span className={styles.date}>
                {new Date(frontmatter.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </div>
            <h1 className={styles.title}>{frontmatter.title}</h1>
            <p className={styles.summary}>{frontmatter.summary}</p>
            <div className={styles.tags}>
              {frontmatter.tags.map(tag => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          </header>

          <div className={styles.content}>
            <MDXRemote source={content} />
          </div>

          {frontmatter.disclaimer && <Disclaimer />}
        </div>
      </article>
    </>
  )
}
