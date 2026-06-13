/**
 * Four L-bracket corners — viewfinder framing on image hover.
 * Parent must have the `group` class; brackets go 0.3 → 1 opacity.
 */
export default function LBracketOverlay() {
  const arm = 'absolute h-3 w-3 border-white/20'
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-30 transition-opacity duration-300 group-hover:opacity-100"
    >
      <span className={`${arm} left-[15px] top-[15px] border-l-[1.5px] border-t-[1.5px]`} />
      <span className={`${arm} right-[15px] top-[15px] border-r-[1.5px] border-t-[1.5px]`} />
      <span className={`${arm} bottom-[15px] left-[15px] border-b-[1.5px] border-l-[1.5px]`} />
      <span className={`${arm} bottom-[15px] right-[15px] border-b-[1.5px] border-r-[1.5px]`} />
    </div>
  )
}
