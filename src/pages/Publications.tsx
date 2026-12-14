import { useMemo, useState } from 'react'
import { useData } from '../data/DataContext'
import { Editable } from '../components/Editable'
import { Sortable, moveItem } from '../components/Sortable'
import { AddButton, DeleteButton } from '../components/editbits'

export default function Publications() {
  const { data, update, editMode } = useData()
  const { publications } = data
  const years = useMemo(
    () => [...new Set(publications.map((p) => p.year))].sort((a, b) => b - a),
    [publications],
  )
  // 初始：除最近一年外全部收起
  const [closedYears, setClosedYears] = useState<Set<number>>(() => new Set(years.slice(1)))

  // 按年份分组（年份降序；编辑模式下不做排序，避免拖动被打乱）
  const groups = useMemo(() => {
    const indexed = publications.map((p, i) => ({ p, i }))
    if (!editMode) indexed.sort((a, b) => b.p.year - a.p.year)
    const map = new Map<number, { p: (typeof publications)[number]; i: number }[]>()
    for (const it of indexed) {
      const list = map.get(it.p.year) ?? []
      list.push(it)
      map.set(it.p.year, list)
    }
    return [...map.entries()].sort((a, b) => b[0] - a[0])
  }, [publications, editMode])

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <p className="text-gold text-xs tracking-[0.35em] mb-2 font-medium">PUBLICATIONS</p>
      <h1 className="font-serif font-black text-3xl md:text-4xl mb-2">论文发表</h1>
      <p className="text-ink/60 mb-12">Publications{editMode ? '（可拖动调整顺序）' : '（按年份分组）'}</p>

      <div className="space-y-8">
        {groups.map(([year, list]) => {
                  const open = editMode || !closedYears.has(year)
          return (
          <section key={year}>
            <button
              onClick={() =>
                setClosedYears((prev) => {
                  const next = new Set(prev)
                  if (next.has(year)) next.delete(year)
                  else next.add(year)
                  return next
                })
              }
              className="w-full flex items-center justify-between border-b border-ink pb-2 mb-6 text-left group"
            >
              <span className="font-serif font-bold text-2xl text-gold group-hover:text-ink transition-colors">
                {year}
                <span className="text-sm font-sans text-ink/40 ml-3">{list.length} 篇</span>
              </span>
              <span className="text-xs text-ink/50 border border-mist rounded-full px-3 py-1 group-hover:border-gold group-hover:text-gold transition-colors">
                {open ? '收起 ▲' : '展开 ▼'}
              </span>
            </button>
            <div className={open ? 'space-y-5' : 'hidden'}>
              {list.map(({ p, i }) => (
                <Sortable key={i} index={i} onMove={(f, t) => update((d) => void (d.publications = moveItem(d.publications, f, t)))}>
                  <div className="leading-7 w-full">
                    <div className="flex items-start gap-2">
                      <div className="flex-1 min-w-0">
                        {editMode && (
                          <input
                            value={p.link ?? ''}
                            onChange={(e) => update((d) => void (d.publications[i].link = e.target.value || undefined))}
                            placeholder="DOI 链接（选填）"
                            className="mb-1 w-full text-xs px-2 py-1 bg-white/70 border border-dashed border-mist rounded focus:border-gold outline-none"
                          />
                        )}
                        <Editable
                          tag="p"
                          value={p.authors}
                          onCommit={(v) => update((d) => void (d.publications[i].authors = v))}
                          className="text-ink/70 text-sm"
                        />
                        <Editable
                          tag="p"
                          value={p.title}
                          onCommit={(v) => update((d) => void (d.publications[i].title = v))}
                          className="font-medium"
                        />
                        <div className="flex flex-wrap items-baseline gap-x-3">
                          <Editable
                            tag="span"
                            value={p.venue}
                            onCommit={(v) => update((d) => void (d.publications[i].venue = v))}
                            className="text-sm text-ink/60 italic"
                          />
                          <Editable
                            tag="span"
                            value={String(p.year)}
                            onCommit={(v) => update((d) => void (d.publications[i].year = Number(v) || p.year))}
                            className="text-xs text-gold font-mono"
                          />
                          {p.link ? (
                            <a
                              href={p.link}
                              target="_blank"
                              rel="noreferrer"
                              className="text-xs text-gold hover:underline whitespace-nowrap"
                            >
                              DOI ↗
                            </a>
                          ) : (
                            editMode && (
                              <span className="text-xs text-ink/40">无 DOI（编辑时可在下方输入框补填）</span>
                            )
                          )}
                        </div>
                      </div>
                      {editMode && (
                        <DeleteButton onClick={() => update((d) => void d.publications.splice(i, 1))} />
                      )}
                    </div>
                  </div>
                </Sortable>
              ))}
            </div>
          </section>
          )
        })}
      </div>
      <AddButton
        label="添加论文"
        onClick={() =>
          update((d) =>
            void d.publications.unshift({
              year: new Date().getFullYear(),
              authors: '作者列表',
              title: '论文标题',
              venue: '期刊/会议名称',
            }),
          )
        }
      />
    </div>
  )
}
