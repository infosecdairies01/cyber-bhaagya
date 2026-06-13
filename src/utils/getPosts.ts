import type { ComponentType } from 'react'

export interface PostFrontmatter {
  title: string
  slug: string
  date: string
  readTime: string
  category: string
  categoryColor: string
  excerpt: string
  coverImage: string
  featured?: boolean
  tags?: string[]
}

export interface Post {
  meta: PostFrontmatter
  Component: ComponentType<Record<string, unknown>>
}

interface MdxModule {
  default: ComponentType<Record<string, unknown>>
  frontmatter: PostFrontmatter
}

// Frontmatter is parsed at build time (remark-frontmatter +
// remark-mdx-frontmatter) and exported from each MDX module.
const modules = import.meta.glob<MdxModule>('/content/posts/*.mdx', {
  eager: true,
})

export function getPosts(): Post[] {
  return Object.values(modules)
    .map((m) => ({ meta: m.frontmatter, Component: m.default }))
    .sort((a, b) => +new Date(b.meta.date) - +new Date(a.meta.date))
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.meta.slug === slug)
}

export function formatDate(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}
