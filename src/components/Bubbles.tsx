/** 最新动态两侧：五彩泡泡上飘 + 小鱼左右游动 */
const N = 16
const FISH = 4
const PALETTE = [
  ['#7DD3FC', '#0EA5E9'], ['#FCA5A5', '#EF4444'], ['#FCD34D', '#F59E0B'],
  ['#86EFAC', '#10B981'], ['#C4B5FD', '#8B5CF6'], ['#F9A8D4', '#EC4899'],
]
export default function Bubbles() {
  const bubbles = Array.from({ length: N }, (_, i) => {
    const side = i < N / 2 ? { min: 1, max: 16 } : { min: 84, max: 99 }
    const [c1, c2] = PALETTE[i % PALETTE.length]
    return {
      key: i,
      left: side.min + Math.random() * (side.max - side.min),
      size: 8 + Math.random() * 16,
      dur: 6 + Math.random() * 6,
      delay: -Math.random() * 12,
      c1, c2,
    }
  })
  const fishes = Array.from({ length: FISH }, (_, i) => ({
    key: 'f' + i,
    top: 10 + Math.random() * 70,
    size: 30 + Math.random() * 22,
    dur: 12 + Math.random() * 8,
    delay: -Math.random() * 16,
    color: PALETTE[(i + 2) % PALETTE.length][1],
  }))
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {bubbles.map((b) => (
        <span
          key={b.key}
          className="bubble-rise absolute rounded-full"
          style={{
            left: `${b.left}%`,
            bottom: '-30px',
            width: b.size,
            height: b.size,
            background: `radial-gradient(circle at 32% 30%, rgba(255,255,255,0.95), ${b.c1}66 55%, ${b.c2}44)`,
            borderColor: `${b.c1}88`,
            animationDuration: `${b.dur}s`,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}
      {fishes.map((f) => (
        <span
          key={f.key}
          className="fish-swim absolute"
          style={{
            left: '-70px',
            top: `${f.top}%`,
            width: f.size,
            animationDuration: `${f.dur}s`,
            animationDelay: `${f.delay}s`,
          }}
        >
          <svg viewBox="0 0 60 32" className="fish-body w-full h-auto">
            <ellipse cx="24" cy="16" rx="20" ry="11" fill={f.color} opacity="0.8" />
            <path d="M42,16 L58,6 L54,16 L58,26 Z" fill={f.color} opacity="0.65" />
            <circle cx="12" cy="13" r="2.6" fill="#fff" />
            <circle cx="12.8" cy="13.4" r="1.3" fill="#333" />
          </svg>
        </span>
      ))}
    </div>
  )
}
