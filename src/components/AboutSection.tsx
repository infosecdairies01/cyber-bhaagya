import { useEffect, useRef, useState } from 'react'

// ─── terminal script ───────────────────────────────────────────
// Each line: type = render style, text = full string, speed = ms/char (0 = instant)
const SCRIPT = [
  { type: 'prompt', text: 'whoami',                                       speed: 70 },
  { type: 'output', text: 'cyber-bhaagya@anon',                           speed: 0  },
  { type: 'blank',  text: '',                                              speed: 0  },
  { type: 'prompt', text: 'cat .profile',                                  speed: 70 },
  { type: 'fence',  text: '---',                                           speed: 0  },
  { type: 'kv',     text: 'name: Cyber Bhaagya',                          speed: 28 },
  { type: 'kv',     text: 'role: anonymous cybersecurity researcher',      speed: 18 },
  { type: 'kv',     text: 'motive: awareness. anonymity. impact.',         speed: 18 },
  { type: 'kv',     text: 'location: [REDACTED]',                         speed: 28 },
  { type: 'fence',  text: '---',                                           speed: 0  },
  { type: 'blank',  text: '',                                              speed: 0  },
  { type: 'text',   text: 'The name means fate — fate always finds a way.',speed: 14 },
  { type: 'text',   text: "She exposes the threats you don't know exist.", speed: 14 },
  { type: 'blank',  text: '',                                              speed: 0  },
  { type: 'prompt', text: 'ls -1 skills/',                                 speed: 70 },
  { type: 'dir',    text: 'OSINT/',                                        speed: 0  },
  { type: 'dir',    text: 'Digital_Forensics/',                            speed: 0  },
  { type: 'dir',    text: 'Social_Engineering/',                           speed: 0  },
  { type: 'dir',    text: 'Malware_Analysis/',                             speed: 0  },
  { type: 'dir',    text: 'Threat_Intelligence/',                          speed: 0  },
  { type: 'blank',  text: '',                                              speed: 0  },
] as const

// post-prompt delays (ms) before the next line starts appearing
const POST_PROMPT_PAUSE = 320
const LINE_GAP = 55

// ─── line renderer ─────────────────────────────────────────────
function TermLine({ type, text }: { type: string; text: string }) {
  if (type === 'blank') return <div className="h-3" />

  if (type === 'prompt') {
    return (
      <div className="flex items-center gap-2">
        <span className="select-none text-cb-hover">$</span>
        <span className="text-cb-text/80">{text}</span>
      </div>
    )
  }

  if (type === 'output') {
    return <div className="pl-4 text-cb-hover/90">{text}</div>
  }

  if (type === 'fence') {
    return <div className="text-cb-muted/35 select-none">{text}</div>
  }

  if (type === 'kv') {
    // split at first ': '
    const sep = text.indexOf(': ')
    if (sep === -1) return <div className="text-cb-accent/80">{text}</div>
    return (
      <div>
        <span className="text-cb-accent/80">{text.slice(0, sep + 2)}</span>
        <span className="text-cb-text/85">{text.slice(sep + 2)}</span>
      </div>
    )
  }

  if (type === 'text') {
    return <div className="text-cb-muted/80 leading-[1.85]">{text}</div>
  }

  if (type === 'dir') {
    return <div className="pl-4 text-cb-hover/70">{text}</div>
  }

  return <div>{text}</div>
}

// ─── component ─────────────────────────────────────────────────
export default function AboutSection() {
  const sectionRef  = useRef<HTMLElement>(null)
  const bottomRef   = useRef<HTMLDivElement>(null)
  const [started,   setStarted]   = useState(false)
  const [lineIdx,   setLineIdx]   = useState(0)   // line currently being typed
  const [charIdx,   setCharIdx]   = useState(0)   // chars revealed on that line
  const [done,      setDone]      = useState(false)

  // Trigger when section scrolls into view
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStarted(true); obs.disconnect() } },
      { threshold: 0.15 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  // Typing engine
  useEffect(() => {
    if (!started || done) return
    if (lineIdx >= SCRIPT.length) { setDone(true); return }

    const line = SCRIPT[lineIdx]
    const text = line.text as string

    // blank / fence / dir / output — instant: short gap then advance
    if (line.speed === 0) {
      const t = setTimeout(() => { setLineIdx(i => i + 1); setCharIdx(0) }, LINE_GAP)
      return () => clearTimeout(t)
    }

    // typing a character
    if (charIdx < text.length) {
      const t = setTimeout(() => setCharIdx(c => c + 1), line.speed)
      return () => clearTimeout(t)
    }

    // finished typing this line — pause before next
    const pause = line.type === 'prompt' ? POST_PROMPT_PAUSE : LINE_GAP
    const t = setTimeout(() => { setLineIdx(i => i + 1); setCharIdx(0) }, pause)
    return () => clearTimeout(t)
  }, [started, done, lineIdx, charIdx])

  // auto-scroll terminal as content grows
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [lineIdx])

  // build displayed lines
  const completedLines = SCRIPT.slice(0, lineIdx)
  const activeText     = lineIdx < SCRIPT.length ? (SCRIPT[lineIdx].text as string).slice(0, charIdx) : null
  const activeLine     = lineIdx < SCRIPT.length ? SCRIPT[lineIdx] : null

  return (
    <section id="about" ref={sectionRef} className="bg-cb-bg px-6 py-28">
      <div className="mx-auto max-w-4xl">

        {/* section label */}
        <p
          className="mb-8 font-sans text-xs font-medium text-cb-hover"
          style={{ letterSpacing: '3px' }}
        >
          // about
        </p>

        {/* terminal window */}
        <div className="overflow-hidden rounded border border-cb-border bg-[#0c0c0c] shadow-2xl">

          {/* title bar */}
          <div className="flex items-center gap-1.5 border-b border-cb-border bg-[#111] px-4 py-2.5">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="mx-auto font-mono text-[11px] tracking-widest text-cb-muted/50">
              bash — cyber-bhaagya@anon: ~
            </span>
          </div>

          {/* terminal body */}
          <div className="max-h-[420px] overflow-y-auto p-5 font-mono text-[12px] leading-loose md:max-h-none md:overflow-visible">

            {/* completed lines */}
            {completedLines.map((line, i) => (
              <TermLine key={i} type={line.type} text={line.text as string} />
            ))}

            {/* active (currently typing) line */}
            {activeLine && activeText !== null && (
              <div>
                {activeLine.type === 'prompt' && (
                  <div className="flex items-center gap-2">
                    <span className="select-none text-cb-hover">$</span>
                    <span className="text-cb-text/80">{activeText}</span>
                    <span className="inline-block w-[7px] h-[13px] bg-cb-accent align-middle animate-blink" aria-hidden="true" />
                  </div>
                )}
                {activeLine.type === 'kv' && (() => {
                  const sep = activeText.indexOf(': ')
                  return sep === -1 ? (
                    <div>
                      <span className="text-cb-accent/80">{activeText}</span>
                      <span className="inline-block w-[7px] h-[13px] bg-cb-accent align-middle animate-blink ml-0.5" aria-hidden="true" />
                    </div>
                  ) : (
                    <div>
                      <span className="text-cb-accent/80">{activeText.slice(0, sep + 2)}</span>
                      <span className="text-cb-text/85">{activeText.slice(sep + 2)}</span>
                      <span className="inline-block w-[7px] h-[13px] bg-cb-accent align-middle animate-blink ml-0.5" aria-hidden="true" />
                    </div>
                  )
                })()}
                {(activeLine.type === 'text' || activeLine.type === 'output') && (
                  <div className={activeLine.type === 'text' ? 'text-cb-muted/80 leading-[1.85]' : 'pl-4 text-cb-hover/90'}>
                    {activeLine.type === 'text' ? '' : ''}{activeText}
                    <span className="inline-block w-[7px] h-[13px] bg-cb-accent align-middle animate-blink ml-0.5" aria-hidden="true" />
                  </div>
                )}
              </div>
            )}

            {/* idle cursor after all lines */}
            {done && (
              <div className="flex items-center gap-2 mt-1">
                <span className="select-none text-cb-hover">$</span>
                <span className="inline-block w-[7px] h-[13px] bg-cb-accent align-middle animate-blink" aria-hidden="true" />
              </div>
            )}

            <div ref={bottomRef} />
          </div>
        </div>
      </div>
    </section>
  )
}
