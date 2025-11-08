/**
 * MDX Content Utilities - NP Equities
 *
 * Type-safe utilities for loading and parsing MDX content.
 * Supports Insights and Case Studies.
 */

import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { InsightFrontmatter, CaseStudyFrontmatter, InsightType } from '@/types/content'

const contentDirectory = path.join(process.cwd(), 'content')

// === Insights ===

export async function getAllInsights(): Promise<InsightFrontmatter[]> {
  const insightsDir = path.join(contentDirectory, 'insights')

  if (!fs.existsSync(insightsDir)) {
    return []
  }

  const fileNames = fs.readdirSync(insightsDir).filter(name => name.endsWith('.mdx'))

  const insights = fileNames.map(fileName => {
    const slug = fileName.replace(/\.mdx$/, '')
    const fullPath = path.join(insightsDir, fileName)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data } = matter(fileContents)

    return {
      ...data,
      slug,
    } as InsightFrontmatter
  })

  // Sort by date, newest first
  return insights.sort((a, b) => (new Date(b.date) > new Date(a.date) ? 1 : -1))
}

export async function getInsightBySlug(slug: string) {
  const fullPath = path.join(contentDirectory, 'insights', `${slug}.mdx`)

  if (!fs.existsSync(fullPath)) {
    return null
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)

  return {
    frontmatter: { ...data, slug } as InsightFrontmatter,
    content,
  }
}

export async function getFeaturedInsights(limit: number = 3): Promise<InsightFrontmatter[]> {
  const allInsights = await getAllInsights()
  return allInsights.filter(insight => insight.featured).slice(0, limit)
}

export async function getInsightsByType(type: InsightType): Promise<InsightFrontmatter[]> {
  const allInsights = await getAllInsights()
  return allInsights.filter(insight => insight.type === type)
}

export async function getInsightsByTag(tag: string): Promise<InsightFrontmatter[]> {
  const allInsights = await getAllInsights()
  return allInsights.filter(insight => insight.tags.includes(tag))
}

export function getAllTags(): string[] {
  const insightsDir = path.join(contentDirectory, 'insights')

  if (!fs.existsSync(insightsDir)) {
    return []
  }

  const fileNames = fs.readdirSync(insightsDir).filter(name => name.endsWith('.mdx'))

  const tagsSet = new Set<string>()

  fileNames.forEach(fileName => {
    const fullPath = path.join(insightsDir, fileName)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data } = matter(fileContents)

    if (data.tags && Array.isArray(data.tags)) {
      data.tags.forEach((tag: string) => tagsSet.add(tag))
    }
  })

  return Array.from(tagsSet).sort()
}

// === Case Studies ===

export async function getAllCaseStudies(): Promise<CaseStudyFrontmatter[]> {
  const caseStudiesDir = path.join(contentDirectory, 'case-studies')

  if (!fs.existsSync(caseStudiesDir)) {
    return []
  }

  const fileNames = fs.readdirSync(caseStudiesDir).filter(name => name.endsWith('.mdx'))

  const caseStudies = fileNames.map(fileName => {
    const slug = fileName.replace(/\.mdx$/, '')
    const fullPath = path.join(caseStudiesDir, fileName)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data } = matter(fileContents)

    return {
      ...data,
      slug,
    } as CaseStudyFrontmatter
  })

  // Sort by date, newest first
  return caseStudies.sort((a, b) => (new Date(b.date) > new Date(a.date) ? 1 : -1))
}

export async function getCaseStudyBySlug(slug: string) {
  const fullPath = path.join(contentDirectory, 'case-studies', `${slug}.mdx`)

  if (!fs.existsSync(fullPath)) {
    return null
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)

  return {
    frontmatter: { ...data, slug } as CaseStudyFrontmatter,
    content,
  }
}
