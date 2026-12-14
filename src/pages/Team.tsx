import { useData } from '../data/DataContext'
import { Editable } from '../components/Editable'
import { Sortable, moveItem } from '../components/Sortable'
import { AddButton, DeleteButton } from '../components/editbits'

export default function Team() {
  const { data, update, editMode } = useData()
  const { pi, members, groupInfo } = data

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <p className="text-gold text-xs tracking-[0.35em] mb-2 font-medium">OUR TEAM</p>
      <h1 className="font-serif font-black text-3xl md:text-4xl mb-2">团队成员</h1>
      <p className="text-ink/60 mb-12">Our Team</p>

      {/* 课题组长 */}
      <section className="mb-14">
        <h2 className="font-serif font-bold text-xl mb-5 border-b border-mist pb-2">课题组长</h2>
        <div className="glass-card rounded-xl p-8 flex flex-col md:flex-row gap-6">
          {pi.avatar ? (
            <img
              src={pi.avatar}
              alt={pi.name}
              className="w-24 h-24 rounded-full object-cover object-top shrink-0"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-mist flex items-center justify-center font-serif text-2xl text-ink/40 shrink-0">
              {pi.name.slice(0, 1)}
            </div>
          )}
          <div className="flex-1">
            <Editable
              tag="p"
              value={pi.name}
              onCommit={(v) => update((d) => void (d.pi.name = v))}
              className="font-serif font-bold text-2xl"
            />
            <Editable
              tag="p"
              value={pi.title ?? ''}
              onCommit={(v) => update((d) => void (d.pi.title = v))}
              className="text-sm text-gold mt-1"
            />
            <Editable
              tag="p"
              value={pi.email ?? ''}
              onCommit={(v) => update((d) => void (d.pi.email = v))}
              className="text-sm text-ink/60 mt-1"
              placeholder="（邮箱）"
            />
            <Editable
              tag="p"
              value={pi.research ?? ''}
              onCommit={(v) => update((d) => void (d.pi.research = v))}
              className="mt-4 text-ink/80 leading-7"
            />
            {pi.email && <p className="text-sm text-ink/60 mt-2">Email: {pi.email}</p>}
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              {pi.orcid && (
                <a href={pi.orcid} target="_blank" rel="noreferrer" className="px-3 py-1 rounded-full border border-mist hover:border-gold hover:text-gold transition-colors">
                  ORCID 学术档案 ↗
                </a>
              )}
              {pi.cnki && (
                <a href={pi.cnki} target="_blank" rel="noreferrer" className="px-3 py-1 rounded-full border border-mist hover:border-gold hover:text-gold transition-colors">
                  知网作者主页 ↗
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 学生成员 */}
      <section>
        <h2 className="font-serif font-bold text-xl mb-5 border-b border-mist pb-2">
          研究学生{editMode ? '（可拖动排序）' : ''}
        </h2>
        {members.length === 0 && (
          <p className="text-sm text-ink/50 py-4">成员信息整理中，敬请期待。</p>
        )}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((m, i) => (
            <Sortable key={i} index={i} className="h-full" onMove={(f, t) => update((d) => void (d.members = moveItem(d.members, f, t)))}>
              <div className="glass-card rounded-xl p-6 hover:shadow-lift hover:-translate-y-0.5 transition-all duration-200 w-full h-full flex flex-col">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 rounded-full bg-mist flex items-center justify-center font-serif text-ink/40 shrink-0">
                    {m.name.slice(0, 1)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <Editable
                      tag="p"
                      value={m.name}
                      onCommit={(v) => update((d) => void (d.members[i].name = v))}
                      className="font-medium"
                    />
                    <Editable
                      tag="p"
                      value={m.role}
                      onCommit={(v) => update((d) => void (d.members[i].role = v))}
                      className="text-xs text-gold"
                    />
                  </div>
                  {editMode && <DeleteButton onClick={() => update((d) => void d.members.splice(i, 1))} />}
                </div>
                <Editable
                  tag="p"
                  value={m.research ?? ''}
                  onCommit={(v) => update((d) => void (d.members[i].research = v))}
                  className="text-sm text-ink/70"
                  placeholder="（研究方向）"
                />
              </div>
            </Sortable>
          ))}
        </div>
        <AddButton
          label="添加成员"
          onClick={() => update((d) => void d.members.push({ name: '新成员', role: '硕士生', research: '' }))}
        />
      </section>

      <section className="mt-16 text-ink/70">
        <p>
          更多信息请联系课题组：
          <Editable
            tag="span"
            value={groupInfo.email}
            onCommit={(v) => update((d) => void (d.groupInfo.email = v))}
            className="text-gold"
          />
        </p>
      </section>
    </div>
  )
}
