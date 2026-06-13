import { Instagram } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="flex flex-col items-center justify-between gap-4 border-t border-cb-border bg-cb-bg px-6 py-8 text-center sm:flex-row sm:text-left md:px-10">
      <span className="font-display text-lg text-cb-text">Cyber Bhaagya</span>

      <a
        href="https://instagram.com/CyberBhaagya"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-cb-muted transition-colors duration-200 hover:text-cb-text"
        aria-label="Cyber Bhaagya on Instagram"
      >
        <Instagram size={16} aria-hidden="true" />
        <span className="font-sans text-[13px]">@CyberBhaagya</span>
      </a>

      <span className="font-sans text-[13px] italic text-cb-muted">
        stay safe. stay anonymous.
      </span>
    </footer>
  )
}
