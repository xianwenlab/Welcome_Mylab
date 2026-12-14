import { useData } from '../data/DataContext'
import { Editable } from '../components/Editable'
import { Sortable, moveItem } from '../components/Sortable'
import { AddButton, DeleteButton, KeywordEditor } from '../components/editbits'

export default function Research() {
  const { data, update, editMode } = useData()
  const { researchDirections, joinUs } = data

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <p className="text-gold text-xs tracking-[0.35em] mb-2 font-medium">RESEARCH</p>
      <h1 className="font-serif font-black text-3xl md:text-4xl mb-2">研究方向</h1>
      <p className="text-ink/60 mb-12">Research Directions</p>

      <div className="space-y-10">
        {researchDirections.map((d, i) => (
          <Sortable key={i} index={i} onMove={(f, t) => update((x) => void (x.researchDirections = moveItem(x.researchDirections, f, t)))}>
            <article className="glass-card rounded-xl p-8 hover:shadow-lift transition-all duration-200 w-full">
              <div className="flex items-baseline gap-4 mb-4">
                <span className="font-serif text-gold text-2xl">0{i + 1}</span>
                <Editable
                  tag="h2"
                  value={d.title}
                  onCommit={(v) => update((x) => void (x.researchDirections[i].title = v))}
                  className="font-serif font-bold text-2xl"
                />
                {editMode && <DeleteButton onClick={() => update((x) => void x.researchDirections.splice(i, 1))} />}
              </div>
              <Editable
                tag="p"
                value={d.description}
                onCommit={(v) => update((x) => void (x.researchDirections[i].description = v))}
                className="text-ink/80 leading-8"
              />
              <div className="mt-5">
                <KeywordEditor
                  keywords={d.keywords}
                  onChange={(next) => update((x) => void (x.researchDirections[i].keywords = next))}
                />
              </div>
            </article>
          </Sortable>
        ))}
      </div>
      <AddButton
        label="添加研究方向"
        onClick={() =>
          update((d) =>
            void d.researchDirections.push({ title: '新研究方向', description: '请在此填写详细介绍。', keywords: [] }),
          )
        }
      />

      <section className="mt-16 glass-card rounded-xl p-8 md:p-10 relative overflow-hidden">
        <h2 className="font-serif font-bold text-xl mb-3 text-gold">加入我们</h2>
        <img src="ink-corner.png" alt="" aria-hidden className="hidden md:block absolute right-0 bottom-0 w-56 opacity-60 pointer-events-none mix-blend-multiply" />
        <Editable
          tag="p"
          value={joinUs.message}
          onCommit={(v) => update((d) => void (d.joinUs.message = v))}
          className="leading-8 text-ink/80 relative"
        />
      </section>
    </div>
  )
}
