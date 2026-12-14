import { useData } from '../data/DataContext'

/** 编辑模式下才显示的「+ 添加」按钮 */
export function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  const { editMode } = useData()
  if (!editMode) return null
  return (
    <button
      onClick={onClick}
      className="mt-3 w-full py-2 border border-dashed border-gold/70 text-gold text-sm rounded hover:bg-gold/10 transition-colors"
    >
      + {label}
    </button>
  )
}

/** 编辑模式下才显示的「删除」按钮 */
export function DeleteButton({ onClick, title = '删除此项' }: { onClick: () => void; title?: string }) {
  const { editMode } = useData()
  if (!editMode) return null
  return (
    <button
      onClick={onClick}
      title={title}
      className="shrink-0 w-6 h-6 leading-none text-ink/50 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
    >
      ×
    </button>
  )
}

/** 关键词数组编辑：可增删改 */
export function KeywordEditor({
  keywords,
  onChange,
}: {
  keywords: string[]
  onChange: (next: string[]) => void
}) {
  const { editMode } = useData()
  if (!editMode) {
    return (
      <div className="flex flex-wrap gap-2">
        {keywords.map((k) => (
          <span key={k} className="text-xs px-2.5 py-1 bg-mist text-ink/70">
            {k}
          </span>
        ))}
      </div>
    )
  }
  return (
    <div className="flex flex-wrap items-center gap-2">
      {keywords.map((k, i) => (
        <span key={i} className="inline-flex items-center gap-1 text-xs px-2 py-1 bg-mist rounded">
          <input
            value={k}
            onChange={(e) => {
              const next = keywords.slice()
              next[i] = e.target.value
              onChange(next)
            }}
            className="bg-transparent outline-none w-20 min-w-10 focus:w-28 transition-all"
          />
          <button
            onClick={() => onChange(keywords.filter((_, j) => j !== i))}
            className="text-ink/40 hover:text-red-600 leading-none"
          >
            ×
          </button>
        </span>
      ))}
      <button
        onClick={() => onChange([...keywords, '新关键词'])}
        className="text-xs px-2 py-1 border border-dashed border-gold/70 text-gold rounded hover:bg-gold/10"
      >
        + 关键词
      </button>
    </div>
  )
}
