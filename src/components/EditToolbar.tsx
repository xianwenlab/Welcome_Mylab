import { useRef, useState } from 'react'
import { useData } from '../data/DataContext'

/** 编辑模式下的底部工具栏 + GitHub 设置弹窗 */
export default function EditToolbar() {
  const { editMode, setEditMode, publish, publishing, exportJson, importJson, resetLocal, hasLocal, gh, saveGh } =
    useData()
  const [showSettings, setShowSettings] = useState(false)
  const [msg, setMsg] = useState('')
  const [form, setForm] = useState(gh)
  const fileRef = useRef<HTMLInputElement>(null)

  if (!editMode) return null

  const run = async (fn: () => Promise<string> | string) => {
    setMsg('处理中…')
    try {
      setMsg(await fn())
    } catch (e) {
      setMsg(`❌ ${(e as Error).message}`)
    }
  }

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 z-[60] bg-ink text-paper shadow-lg">
        <div className="max-w-6xl mx-auto px-3 py-2 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-gold font-medium mr-1">编辑模式</span>
          <button
            onClick={() => run(publish)}
            disabled={publishing}
            className="px-3 py-1.5 bg-gold text-ink font-medium rounded disabled:opacity-50"
          >
            {publishing ? '提交中…' : '发布到 GitHub'}
          </button>
          <button onClick={() => setShowSettings(true)} className="px-3 py-1.5 border border-paper/30 rounded hover:border-gold">
            设置
          </button>
          <button onClick={exportJson} className="px-3 py-1.5 border border-paper/30 rounded hover:border-gold">
            导出 JSON
          </button>
          <button
            onClick={() => fileRef.current?.click()}
            className="px-3 py-1.5 border border-paper/30 rounded hover:border-gold"
          >
            导入 JSON
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) run(async () => {
                await importJson(f)
                return '✅ 已导入'
              })
              e.target.value = ''
            }}
          />
          {hasLocal && (
            <button
              onClick={() => run(() => {
                resetLocal()
                return '已恢复为线上内容（未发布）'
              })}
              className="px-3 py-1.5 border border-paper/30 rounded hover:border-gold"
            >
              撤销本地修改
            </button>
          )}
          <span className="text-xs opacity-80 ml-auto max-w-[45%] truncate" title={msg}>
            {msg}
          </span>
          <button onClick={() => setEditMode(false)} className="px-3 py-1.5 border border-paper/30 rounded hover:border-gold">
            退出编辑
          </button>
        </div>
      </div>

      {showSettings && (
        <div className="fixed inset-0 z-[70] bg-black/50 flex items-center justify-center p-4" onClick={() => setShowSettings(false)}>
          <div className="bg-paper text-ink max-w-lg w-full rounded shadow-xl p-6 max-h-[90vh] overflow-auto" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-serif font-bold text-xl mb-1">GitHub 发布设置</h3>
            <p className="text-xs text-ink/60 mb-5">
              配置一次即可长期使用。Token 仅保存在你自己的浏览器中，不会上传到任何服务器。
            </p>
            <div className="space-y-3 text-sm">
              {(
                [
                  ['owner', '仓库所有者（用户名/组织）', 'your-name'],
                  ['repo', '仓库名', 'lab-website'],
                  ['branch', '分支', 'main'],
                  ['path', '内容文件路径', 'public/content.json'],
                  ['token', 'Personal Access Token', 'github_pat_... 或 ghp_...'],
                  ['message', '提交说明', '更新课题组网站内容'],
                ] as const
              ).map(([key, label, ph]) => (
                <label key={key} className="block">
                  <span className="block text-ink/70 mb-1">{label}</span>
                  <input
                    type={key === 'token' ? 'password' : 'text'}
                    value={form[key]}
                    placeholder={ph}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-mist rounded focus:border-gold outline-none"
                  />
                </label>
              ))}
            </div>
            {gh.owner && gh.repo && (
              <p className="text-xs text-ink/60 mt-3 break-all">
                当前目标：{gh.owner}/{gh.repo} @ {gh.branch} → {gh.path}
              </p>
            )}
            <div className="mt-5 bg-mist/60 p-4 text-xs leading-6 text-ink/75 rounded">
              <p className="font-medium text-ink mb-1">如何生成 Token：</p>
              GitHub → 头像 → Settings → Developer settings → Personal access tokens → Fine-grained tokens →
              选择该仓库 → 权限 <code>Contents: Read and write</code> → 生成并复制。
            </div>
            <div className="mt-5 flex gap-3 justify-end">
              <button onClick={() => setShowSettings(false)} className="px-4 py-2 border border-mist rounded">
                取消
              </button>
              <button
                onClick={() => {
                  saveGh(form)
                  setShowSettings(false)
                  setMsg('✅ 设置已保存')
                }}
                className="px-4 py-2 bg-ink text-paper rounded hover:bg-gold"
              >
                保存
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
