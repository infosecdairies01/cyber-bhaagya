/// <reference types="vite/client" />

declare module '*.mdx' {
  import type { ComponentType } from 'react'
  import type { PostFrontmatter } from './utils/getPosts'
  export const frontmatter: PostFrontmatter
  const MDXComponent: ComponentType<Record<string, unknown>>
  export default MDXComponent
}
