// Static fallback — used when the 3D chunk fails to load or reduced motion is preferred.
// Same visual language as components/SceneFallback, but self-contained here.
export default function Fallback() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -top-24 left-[8%] h-72 w-72 rounded-full bg-rose-light/30 blur-3xl dark:bg-rose/20" />
      <div className="absolute right-[-4rem] top-1/3 h-80 w-80 rounded-full bg-rose/20 blur-3xl dark:bg-rose-light/15" />
      <div className="absolute bottom-[-6rem] left-1/4 h-72 w-72 rounded-full bg-pink-200/40 blur-3xl dark:bg-rose/10" />

      <div className="absolute left-[14%] top-[22%] h-16 w-16 rounded-full bg-gradient-to-br from-rose-light to-rose opacity-80 shadow-glow" />
      <div className="absolute right-[15%] top-[28%] h-24 w-24 rounded-full border-[10px] border-rose/50" />
      <div className="absolute bottom-[26%] right-[22%] h-12 w-12 rotate-45 rounded-2xl bg-gradient-to-br from-rose to-rose-light opacity-70" />
      <div className="absolute bottom-[32%] left-[10%] h-8 w-8 rounded-full bg-rose-light/80" />
      <div className="absolute left-[46%] top-[14%] h-6 w-6 rotate-45 rounded-md border-2 border-rose/60" />
      <div className="absolute bottom-[38%] right-[34%] h-5 w-5 rounded-full bg-rose/60" />
    </div>
  )
}

export function FallbackStatic() {
  return <Fallback />
}