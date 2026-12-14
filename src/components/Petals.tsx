import { useMemo } from 'react'

type FlakeType = 'leaf' | 'snow' | 'petal'

/** 随机混合飘落：薄荷叶 / 雪花 / 花瓣（纯装饰，尊重系统减少动效设置） */
export default function Petals() {

  const flakes = useMemo(() => {
    const types: FlakeType[] = ['leaf', 'snow', 'petal']
    return Array.from({ length: 21 }, (_, i) => ({
      type: types[i % 3 === 0 ? (i / 3) % 3 : i % 3], // 三种均匀混合
      left: (i * 53 + 7) % 100,
      size: 9 + ((i * 11) % 9),
      duration: 10 + ((i * 17) % 10),
      delay: -((i * 2.9) % 16),
      drift: (((i * 41) % 90) - 35) / 4,
    }))
  }, [])

  const styleOf = (f: (typeof flakes)[number]): React.CSSProperties => {
    const common: React.CSSProperties = {
      left: `${f.left}%`,
      width: f.size,
      height: f.size,
      animationDuration: `${f.duration}s`,
      animationDelay: `${f.delay}s`,
      ['--drift' as string]: `${f.drift}vw`,
    }
    if (f.type === 'snow') {
      return { ...common, width: f.size + 4, height: f.size + 4, fontSize: f.size + 4, lineHeight: 1 }
    }
    return common
  }

  const shapeStyle: Record<Exclude<FlakeType, 'snow'>, React.CSSProperties> = {
    leaf: {
      background: 'linear-gradient(135deg, #CBE6C9 0%, #8FBF8A 60%, #6FA871 100%)',
      borderRadius: '2% 100% 2% 100%',
      boxShadow: 'inset 0 0 2px rgba(255,255,255,0.5), 0 1px 2px rgba(46,43,38,0.08)',
    },
    petal: {
      background: 'linear-gradient(135deg, #F6DEDD 0%, #E9B7B4 60%, #D89A97 100%)',
      borderRadius: '150% 10% 150% 10%',
      boxShadow: 'inset 0 0 2px rgba(255,255,255,0.6), 0 1px 2px rgba(46,43,38,0.07)',
    },
  }

  return (
    <div className="petals" aria-hidden>
      {flakes.map((f, i) =>
        f.type === 'snow' ? (
          <span key={i} className="snowflake" style={styleOf(f)}>
            ❄
          </span>
        ) : (
          <span key={i} style={{ ...styleOf(f), ...shapeStyle[f.type] }} />
        ),
      )}
    </div>
  )
}
