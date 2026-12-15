import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useData } from '../data/DataContext'
import { Editable } from '../components/Editable'
import { Sortable, moveItem } from '../components/Sortable'
import { AddButton, DeleteButton } from '../components/editbits'
import PlayfulPets from '../components/PlayfulPets'
import Bubbles from '../components/Bubbles'

export default function Home() {
  // 猫狗随机游走：每隔几秒换一个随机位置，平滑滑动过去
  const rand = () => ({
    x: Math.random() * 86,
    f: Math.random() > 0.5,
    s: 0.75 + Math.random() * 0.35,
    o: 0.7 + Math.random() * 0.3,
  })
  const [petPos, setPetPos] = useState(() => Array.from({ length: 10 }, rand))
  useEffect(() => {
    // 每只猫狗独立计时：静止随机 1~3.5 秒后，快速窜到新位置（冲刺式跑动）
    const timers = petPos.map((_, i) => {
      const tick = () => {
        setPetPos((ps) => ps.map((p, j) => (j === i ? rand() : p)))
        timers[i] = setTimeout(tick, 1200 + Math.random() * 2600)
      }
      return setTimeout(tick, 800 + i * 300 + Math.random() * 1500)
    })
    return () => timers.forEach((t) => clearTimeout(t))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const { data, update, editMode } = useData()
  const { groupInfo, pi, researchDirections, news, members, publications } = data

  const stats = [
    { num: String(researchDirections.length), label: '研究方向' },
    { num: String(publications.length + '+'), label: '发表论文' },
    { num: String(members.length + 1), label: '团队成员' },
  ]

  return (
    <div>
      {/* Hero 区：人参黄连水墨横幅（通栏铺满） */}
      <section className="relative w-full">
        <div className="relative overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-[position:left_bottom]"
            style={{ backgroundImage: "url('ink-hero.png')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-l from-paper/0 via-paper/30 to-paper/75" />
          {/* 猫狗大部队：20 只随机游走 */}
          {petPos.map((p, i) => (
            <PlayfulPets
              key={i}
              className="absolute bottom-0 w-64 md:w-72"
              style={{
                left: `${p.x}%`,
                transform: `scaleX(${p.f ? -1 : 1}) scale(${p.s})`,
                opacity: p.o,
                transition: `left ${(p.s * 1.6).toFixed(2)}s cubic-bezier(0.3,0,0.2,1), transform ${(p.s * 1.6).toFixed(2)}s cubic-bezier(0.3,0,0.2,1)`,
              }}
            />
          ))}

          <div className="relative flex flex-col items-start text-left px-6 py-12 md:py-14 w-full md:w-[46%] ml-auto">
            <div className="flex flex-wrap gap-4 mb-10">
              {stats.map((s) => (
                <div key={s.label} className="glass-card rounded-lg px-5 py-2.5 text-center min-w-24">
                  <p className="font-serif font-black text-xl text-gold">{s.num}</p>
                  <p className="text-xs text-ink/60 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>

            <p className="flex items-center gap-3 text-gold font-serif font-bold text-xl md:text-3xl mb-5">
              {groupInfo.university} · {groupInfo.department}
              <span className="inline-block w-8 h-px bg-gold" />
            </p>
            <Editable
              tag="h1"
              value={groupInfo.name}
              onCommit={(v) => update((d) => void (d.groupInfo.name = v))}
              className="font-serif font-black text-3xl md:text-5xl leading-tight"
            />
            <Editable
              tag="p"
              value={groupInfo.nameEn}
              onCommit={(v) => update((d) => void (d.groupInfo.nameEn = v))}
              className="mt-3 text-ink/50 text-xs md:text-sm tracking-[0.25em] uppercase"
            />
            <Editable
              tag="p"
              value={groupInfo.slogan}
              onCommit={(v) => update((d) => void (d.groupInfo.slogan = v))}
              className="mt-5 font-serif text-base md:text-xl text-ink/75"
            />

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/research"
                className="px-6 py-2.5 rounded-full bg-ink text-paper text-sm tracking-widest shadow-card hover:shadow-lift hover:-translate-y-0.5 transition-all"
              >
                了解研究方向
              </Link>
              <Link
                to="/team"
                className="px-6 py-2.5 rounded-full bg-paper/80 border border-mist text-sm tracking-widest hover:border-gold hover:text-gold transition-colors"
              >
                认识团队成员
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 课题组简介 */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <p className="text-gold text-xs tracking-[0.35em] mb-2 font-medium">ABOUT US</p>
        <h2 className="font-serif font-bold text-3xl mb-8">课题组简介</h2>
        <Editable
          tag="p"
          value={groupInfo.intro}
          onCommit={(v) => update((d) => void (d.groupInfo.intro = v))}
          className="text-ink/80 leading-8 max-w-3xl"
        />
        <div className="mt-10 glass-card rounded-xl p-6 md:p-8 border-l-4 !border-l-gold">
          <p className="text-xs text-ink/50 tracking-widest mb-1">PRINCIPAL INVESTIGATOR</p>
          <p className="font-serif font-bold text-xl">{pi.name}</p>
          <p className="text-sm mt-1 text-gold">{pi.title}</p>
          <p className="text-sm text-ink/70 mt-3 leading-6">{pi.research}</p>
        </div>
      </section>

      {/* 研究方向速览 */}
      <section className="border-t border-white/60">
        <div className="max-w-6xl mx-auto px-4 py-20">
          <p className="text-gold text-xs tracking-[0.35em] mb-2 font-medium">RESEARCH</p>
          <div className="flex items-end justify-between mb-10">
            <h2 className="font-serif font-bold text-3xl">研究方向</h2>
            <Link to="/research" className="text-sm text-gold hover:underline">
              查看全部 →
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {researchDirections.map((d, i) => (
              <div
                key={i}
                className="glass-card rounded-xl p-7 hover:shadow-lift hover:-translate-y-1 transition-all duration-300"
              >
                <p className="font-serif text-gold/60 text-3xl mb-3">0{i + 1}</p>
                <Editable
                  tag="h3"
                  value={d.title}
                  onCommit={(v) => update((x) => void (x.researchDirections[i].title = v))}
                  className="font-serif font-bold text-lg"
                />
                <Editable
                  tag="p"
                  value={d.description}
                  onCommit={(v) => update((x) => void (x.researchDirections[i].description = v))}
                  className="mt-3 text-sm text-ink/70 leading-6"
                />
                <div className="mt-4 flex flex-wrap gap-2">
                  {d.keywords.map((k) => (
                    <span key={k} className="text-xs px-2.5 py-1 rounded-full bg-[#E3F0FF] text-ink/60">
                      {k}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 分析平台 */}
      <section className="border-t border-white/60">
        <div className="max-w-6xl mx-auto px-4 py-20">
          <p className="text-gold text-xs tracking-[0.35em] mb-2 font-medium">PLATFORM</p>
          <div className="flex items-end justify-between mb-8">
            <h2 className="font-serif font-bold text-3xl">分析平台</h2>
            <Link to="/platform" className="text-sm text-gold hover:underline">
              了解平台 →
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="glass-card rounded-xl p-6">
              <h3 className="font-serif font-bold text-xl">NetMedScope</h3>
              <p className="mt-3 text-sm text-ink/70 leading-6">
                网络邻近度、分离度与模块定位的可视化工作台，本地运行，支持 Entrez 与 gene symbol。
              </p>
            </div>
            <div className="glass-card rounded-xl p-6">
              <h3 className="font-serif font-bold text-xl">Network Medicine Analysis Platform</h3>
              <p className="mt-3 text-sm text-ink/70 leading-6">
                邻近度、子网络、GSEA、QSAR 与分子对接合一的离线桌面程序，Windows 免安装。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 最新动态 */}
      <section className="relative border-t border-white/60 overflow-hidden">
        <Bubbles />
        <div className="max-w-6xl mx-auto px-4 py-20">
          <p className="text-gold text-xs tracking-[0.35em] mb-2 font-medium">NEWS</p>
          <div className="flex items-end justify-between mb-8">
            <h2 className="font-serif font-bold text-3xl">最新动态</h2>
            <Link to="/news" className="text-sm text-gold hover:underline">
              查看全部 →
            </Link>
          </div>
          <div className="glass-card rounded-xl px-6 py-2 divide-y divide-mist/70">
            {news.length === 0 && <p className="py-4 text-sm text-ink/50">动态更新中，敬请期待。</p>}
            {news.map((n, i) => (
              <Sortable key={i} index={i} onMove={(f, t) => update((d) => void (d.news = moveItem(d.news, f, t)))}>
                <div className="py-4 flex items-baseline gap-4">
                  <Editable
                    tag="span"
                    value={n.date}
                    onCommit={(v) => update((d) => void (d.news[i].date = v))}
                    className="font-mono text-sm text-gold whitespace-nowrap"
                  />
                  <Editable
                    tag="span"
                    value={n.content}
                    onCommit={(v) => update((d) => void (d.news[i].content = v))}
                    className="text-ink/80"
                  />
                  {editMode && <DeleteButton onClick={() => update((d) => void d.news.splice(i, 1))} />}
                </div>
              </Sortable>
            ))}
          </div>
          <AddButton
            label="添加动态"
            onClick={() =>
              update((d) => void d.news.unshift({ date: new Date().toISOString().slice(0, 10), content: '新动态' }))
            }
          />
        </div>
      </section>
    </div>
  )
}
