import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/blog', label: 'Blog' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // lock body scroll while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const desktopLink = ({ isActive }: { isActive: boolean }) =>
    `font-sans text-[15px] font-medium transition-colors duration-200 ${
      isActive
        ? 'border-b border-cb-accent text-cb-text'
        : 'text-cb-muted hover:text-cb-text'
    }`

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-30 flex flex-row items-center justify-between px-6 py-4 transition-all duration-300 sm:py-5 md:px-10 ${
          scrolled
            ? 'border-b border-cb-border bg-[rgba(10,10,10,0.85)] backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <NavLink
          to="/"
          className="flex flex-row items-center gap-3"
          onClick={() => setOpen(false)}
          aria-label="Cyber Bhaagya — home"
        >
          <span className="h-1.5 w-1.5 animate-blink rounded-full bg-cb-accent" />
          <span className="font-display text-[22px] text-cb-text">
            Cyber Bhaagya
          </span>
        </NavLink>

        {/* desktop nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={desktopLink}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* mobile hamburger */}
        <button
          type="button"
          className="flex h-8 w-8 flex-col items-center justify-center gap-[5px] md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`block h-[1.5px] w-6 bg-cb-text transition-all duration-300 ${
              open ? 'translate-y-[7px] rotate-45' : ''
            }`}
          />
          <span
            className={`block h-[1.5px] w-6 bg-cb-text transition-all duration-300 ${
              open ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block h-[1.5px] w-6 bg-cb-text transition-all duration-300 ${
              open ? '-translate-y-[7px] -rotate-45' : ''
            }`}
          />
        </button>
      </header>

      {/* mobile overlay */}
      <div
        className={`fixed inset-0 z-[29] flex flex-col items-center justify-center gap-8 bg-cb-bg/95 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!open}
      >
        {LINKS.map((l, i) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === '/'}
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
            style={{ transitionDelay: open ? `${150 + i * 80}ms` : '0ms' }}
            className={`font-display text-4xl text-cb-text transition-all duration-300 ${
              open ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
            }`}
          >
            {l.label}
          </NavLink>
        ))}
      </div>
    </>
  )
}
