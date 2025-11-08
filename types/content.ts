/**
 * Content Types - NP Equities
 *
 * Type-safe schemas for MDX content (Insights & Case Studies)
 */

export type InsightType =
  | 'Market Insight'
  | 'Firm Update'
  | 'Case Study'
  | 'Perspective'
  | 'Press Release'

export interface InsightFrontmatter {
  title: string
  slug: string
  summary: string
  date: string // YYYY-MM-DD
  type: InsightType
  tags: string[]
  featured: boolean
  image: {
    src: string
    alt: string
  }
  disclaimer: boolean
}

export interface Insight extends InsightFrontmatter {
  content: string
}

export interface CaseStudyFrontmatter {
  title: string
  slug: string
  sector: string
  date: string // YYYY-MM-DD
  summary: string
  situation: string
  thesis: string
  value_creation: string[]
  outcome: string
  image: {
    src: string
    alt: string
  }
  disclaimer: true
}

export interface CaseStudy extends CaseStudyFrontmatter {
  content: string
}

export type ContentType = 'insight' | 'case-study'

export interface FilterOptions {
  type?: InsightType | 'All'
  tags?: string[]
  searchTerm?: string
}
