const platforms = [
  {
    name: 'NetMedScope',
    tag: '网络医学工作台',
    desc: '把 NetMedPy 的邻近度、分离度与最大连通分量检验做成可视化界面：上传互作网络和两组基因，直接得到可解释的分数。',
    points: [
      '邻近度 / 分离度 / LCC 显著性',
      '本地运行，不需要写代码',
      'Entrez 与 gene symbol 自动识别',
    ],
    link: 'https://github.com/xianwenlab/netmedscope',
    linkLabel: 'GitHub 仓库',
  },
  {
    name: 'Network Medicine Analysis Platform',
    tag: '综合分析平台',
    desc: '把网络邻近度、子网络提取、GSEA、QSAR 与分子对接放进同一个离线桌面程序，可以从靶点筛选一路做到结构验证。',
    points: [
      '邻近度 + 子网络 + 组合/疾病分离',
      'GSEA：Connectivity Map 扰动谱富集',
      'QSAR 建模与 AutoDock Vina 对接',
    ],
    link: 'https://github.com/xianwenlab/Network-Medicine-Calculator',
    linkLabel: '查看仓库与下载',
  },
]

const features = [
  { title: '网络邻近度', body: '药物靶点与疾病基因在人类互作组上的最短距离，配置换检验的 z 与 p。' },
  { title: '分离度', body: '两组蛋白是重叠还是各占一片邻域，负值表示更靠近。' },
  { title: '模块定位 LCC', body: '疾病基因是否在网络上聚成模块，用最大连通分量与随机集合比较。' },
  { title: '子网络提取', body: '沿着最短路径导出节点与边，直接丢进 Gephi 画图。' },
  { title: '扰动谱富集', body: '把疾病基因放到 Connectivity Map 排序上，看它偏向哪一端。' },
  { title: 'QSAR 与对接', body: '活性数据训练模型，再用 Vina 把候选化合物对到靶点结构里。' },
]

const steps = [
  { step: '01', title: '准备输入', body: '一个两列互作网络，加上药物靶点集与疾病基因集；基因用 Entrez 或 symbol 都可以。' },
  { step: '02', title: '跑分析', body: '选择邻近度或分离度，设定置换次数；程序会自动裁出可计算的子网并缓存距离矩阵。' },
  { step: '03', title: '读结果', body: '结果表、热图与子网络一起导出；每个影响数值的参数都写进结果行。' },
]

export default function Platform() {
  return (
    <div>
      <section className="border-b border-mist/80">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <p className="text-gold text-xs tracking-[0.35em] mb-2 font-medium">PLATFORM</p>
          <h1 className="font-serif font-bold text-4xl">分析平台</h1>
          <p className="mt-4 max-w-3xl text-ink/70 leading-7">
            这些工具不发明新的统计方法。邻近度、分离度与模块定位都来自已发表的定义，
            我们做的是把它变成不写代码也能用、每一步都能复现的软件：参数写进结果，
            随机种子可见，同一份输入在不同机器上得到同一组数字。
          </p>
          <p className="mt-3 max-w-3xl text-ink/70 leading-7">
            全部计算在本地完成，不上传数据、不需要联网；适合把网络药理的假设快速筛一遍，
            再决定哪些组合值得进实验。
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14">
        <div className="grid gap-6 md:grid-cols-2">
          {platforms.map((p) => (
            <div key={p.name} className="glass-card rounded-xl p-7 flex flex-col">
              <span className="text-xs px-2.5 py-1 rounded-full bg-[#E3F0FF] text-ink/60 self-start">
                {p.tag}
              </span>
              <h2 className="mt-4 font-serif font-bold text-2xl">{p.name}</h2>
              <p className="mt-3 text-sm text-ink/70 leading-6">{p.desc}</p>
              <ul className="mt-4 space-y-2 text-sm text-ink/75">
                {p.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="text-gold">·</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <a
                href={p.link}
                target="_blank"
                rel="noreferrer"
                className="mt-6 text-sm text-gold hover:underline"
              >
                {p.linkLabel} →
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-white/60">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <h2 className="font-serif font-bold text-2xl mb-8">能做什么</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="glass-card rounded-xl p-5">
                <p className="font-medium">{f.title}</p>
                <p className="mt-2 text-sm text-ink/65 leading-6">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="font-serif font-bold text-2xl mb-8">三步跑完一次分析</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.step} className="border-t border-mist pt-4">
              <p className="font-mono text-sm text-gold">{s.step}</p>
              <p className="mt-1 font-medium">{s.title}</p>
              <p className="mt-2 text-sm text-ink/65 leading-6">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-20">
        <figure className="glass-card rounded-xl overflow-hidden">
          <img
            src="platform-proximity.png"
            alt="邻近度分析结果：逐对 z 分数柱状图"
            className="w-full"
            loading="lazy"
          />
          <figcaption className="px-5 py-3 text-xs text-ink/55">
            邻近度结果示例：柱高为逐对 z 分数，负值表示比随机更靠近。
          </figcaption>
        </figure>
      </section>
    </div>
  )
}
