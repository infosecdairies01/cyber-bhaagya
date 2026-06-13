import { useRef, useState } from 'react'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { MDXProvider } from '@mdx-js/react'

function Callout({ children }: { children?: ReactNode }) {
  return (
    <div className="my-6 rounded-r-lg border-l-4 border-cb-accent bg-[#0d1a10] p-4 font-sans text-[15px] leading-relaxed text-cb-text">
      {children}
    </div>
  )
}

function Pre(props: ComponentPropsWithoutRef<'pre'>) {
  const ref = useRef<HTMLPreElement>(null)
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    const text = ref.current?.innerText ?? ''
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1000)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <div className="relative my-6">
      <button
        type="button"
        onClick={copy}
        aria-label="Copy code to clipboard"
        className="absolute right-3 top-3 z-10 rounded border border-cb-accent bg-[#0f2a1a] px-2 py-1 font-sans text-[11px] font-medium text-cb-hover"
      >
        {copied ? 'Copied!' : 'Copy'}
      </button>
      <pre
        ref={ref}
        {...props}
        className="overflow-x-auto rounded-xl border border-cb-accent bg-[#0a1a0f] p-5 text-sm"
      />
    </div>
  )
}

const components = {
  p: (props: ComponentPropsWithoutRef<'p'>) => (
    <p
      className="mb-5 font-sans text-[17px] leading-[1.85] text-cb-text"
      {...props}
    />
  ),
  a: (props: ComponentPropsWithoutRef<'a'>) => (
    <a
      className="text-cb-hover transition-colors duration-200 hover:underline"
      target={props.href?.startsWith('http') ? '_blank' : undefined}
      rel={props.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      {...props}
    />
  ),
  h2: (props: ComponentPropsWithoutRef<'h2'>) => (
    <h2
      className="mb-4 mt-10 font-display text-[28px] font-bold text-cb-text"
      {...props}
    />
  ),
  h3: (props: ComponentPropsWithoutRef<'h3'>) => (
    <h3
      className="mb-3 mt-8 font-sans text-[22px] font-medium text-cb-text"
      {...props}
    />
  ),
  img: (props: ComponentPropsWithoutRef<'img'>) => (
    <figure className="my-8">
      <img className="w-full rounded-xl" loading="lazy" {...props} />
      {props.alt && (
        <figcaption className="mt-2 text-center font-sans text-[13px] text-cb-muted">
          {props.alt}
        </figcaption>
      )}
    </figure>
  ),
  blockquote: (props: ComponentPropsWithoutRef<'blockquote'>) => (
    <blockquote
      className="my-6 border-l-[3px] border-cb-accent pl-5 font-sans text-base italic text-cb-muted"
      {...props}
    />
  ),
  code: (props: ComponentPropsWithoutRef<'code'>) => {
    // block code (inside <pre>) is handled by hljs classes
    if (props.className?.includes('hljs') || props.className?.includes('language-')) {
      return <code {...props} />
    }
    return (
      <code
        className="rounded bg-[#0f1a0f] px-1.5 py-0.5 font-mono text-sm text-cb-hover"
        {...props}
      />
    )
  },
  pre: Pre,
  ul: (props: ComponentPropsWithoutRef<'ul'>) => (
    <ul
      className="mb-4 list-disc pl-6 font-sans text-base text-cb-muted marker:text-cb-accent"
      {...props}
    />
  ),
  ol: (props: ComponentPropsWithoutRef<'ol'>) => (
    <ol
      className="mb-4 list-decimal pl-6 font-sans text-base text-cb-muted marker:text-cb-accent"
      {...props}
    />
  ),
  li: (props: ComponentPropsWithoutRef<'li'>) => (
    <li className="mb-2 leading-relaxed" {...props} />
  ),
  hr: () => <hr className="my-10 border-cb-border" />,
  table: (props: ComponentPropsWithoutRef<'table'>) => (
    <div className="my-6 overflow-x-auto">
      <table className="w-full border-collapse text-left font-sans text-sm" {...props} />
    </div>
  ),
  th: (props: ComponentPropsWithoutRef<'th'>) => (
    <th
      className="border-b border-cb-accent px-3 py-2 font-medium text-cb-text"
      {...props}
    />
  ),
  td: (props: ComponentPropsWithoutRef<'td'>) => (
    <td className="border-b border-cb-border px-3 py-2 text-cb-muted" {...props} />
  ),
  Callout,
}

export default function ArticleBody({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto mt-12 max-w-[680px] px-6">
      <MDXProvider components={components}>{children}</MDXProvider>
    </div>
  )
}
