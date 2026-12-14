import { useData } from '../data/DataContext'
import { Editable } from '../components/Editable'
import { Sortable, moveItem } from '../components/Sortable'
import { AddButton, DeleteButton } from '../components/editbits'

export default function News() {
  const { data, update, editMode } = useData()
  const { news } = data

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <p className="text-gold text-xs tracking-[0.35em] mb-2 font-medium">NEWS</p>
      <h1 className="font-serif font-black text-3xl md:text-4xl mb-2">新闻动态</h1>
      <p className="text-ink/60 mb-12">News &amp; Updates{editMode ? '（可拖动排序）' : ''}</p>

      <div className="relative pl-6 md:pl-10">
        <div className="absolute left-1 md:left-3 top-2 bottom-2 w-px bg-mist" />
        <div className="space-y-8">
          {news.map((n, i) => (
            <Sortable
              key={i}
              index={i}
              className="relative"
              onMove={(f, t) => update((d) => void (d.news = moveItem(d.news, f, t)))}
            >
              <span className="absolute -left-6 md:-left-10 top-1.5 w-3 h-3 rounded-full bg-gold" />
              <div className="flex items-start gap-2">
                <div className="flex-1 min-w-0">
                  <Editable
                    tag="p"
                    value={n.date}
                    onCommit={(v) => update((d) => void (d.news[i].date = v))}
                    className="font-mono text-sm text-gold"
                  />
                  <Editable
                    tag="p"
                    value={n.content}
                    onCommit={(v) => update((d) => void (d.news[i].content = v))}
                    className="mt-1 text-ink/80 leading-7"
                  />
                </div>
                {editMode && <DeleteButton onClick={() => update((d) => void d.news.splice(i, 1))} />}
              </div>
            </Sortable>
          ))}
        </div>
      </div>
      <AddButton
        label="添加新闻"
        onClick={() =>
          update((d) => void d.news.unshift({ date: new Date().toISOString().slice(0, 10), content: '新动态' }))
        }
      />
    </div>
  )
}
