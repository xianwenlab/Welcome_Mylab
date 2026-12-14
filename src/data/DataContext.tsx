import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { defaultData, DATA_URL, DEFAULT_REMOTE_PATH, type SiteData } from './defaults'

const LS_DATA = 'labSite.content'
const LS_GH = 'labSite.github'

export interface GhConfig {
  owner: string
  repo: string
  branch: string
  path: string
  token: string
  message: string
}

const defaultGh: GhConfig = {
  owner: '',
  repo: '',
  branch: 'main',
  path: DEFAULT_REMOTE_PATH,
  token: '',
  message: '更新课题组网站内容',
}

interface DataCtx {
  data: SiteData
  update: (mutator: (draft: SiteData) => void) => void
  replace: (next: SiteData) => void
  editMode: boolean
  setEditMode: (v: boolean) => void
  hasLocal: boolean
  gh: GhConfig
  saveGh: (c: GhConfig) => void
  publish: () => Promise<string>
  publishing: boolean
  exportJson: () => void
  importJson: (file: File) => Promise<void>
  resetLocal: () => void
}

const Ctx = createContext<DataCtx | null>(null)

function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v)) as T
}

/** UTF-8 安全的 base64 编码（GitHub contents API 需要） */
function toBase64Utf8(str: string): string {
  const bytes = new TextEncoder().encode(str)
  let bin = ''
  const chunk = 0x8000
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode(...Array.from(bytes.subarray(i, i + chunk)))
  }
  return btoa(bin)
}

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<SiteData>(defaultData)
  const [editMode, setEditMode] = useState(false)
  const [hasLocal, setHasLocal] = useState(false)
  const [gh, setGh] = useState<GhConfig>(defaultGh)
  const [publishing, setPublishing] = useState(false)

  // 初始化：始终优先拉取线上 content.json，拉取失败才退回本地缓存/内置默认值
  useEffect(() => {
    fetch(`${DATA_URL}?t=${Date.now()}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (j) {
          setData(j as SiteData)
          localStorage.setItem(LS_DATA, JSON.stringify(j))
        } else {
          const cached = localStorage.getItem(LS_DATA)
          if (cached) {
            try {
              setData(JSON.parse(cached) as SiteData)
              setHasLocal(true)
            } catch { /* ignore */ }
          }
        }
      })
      .catch(() => {
        const cached = localStorage.getItem(LS_DATA)
        if (cached) {
          try {
            setData(JSON.parse(cached) as SiteData)
            setHasLocal(true)
          } catch { /* ignore */ }
        }
      })
    const g = localStorage.getItem(LS_GH)
    if (g) {
      try {
        setGh({ ...defaultGh, ...(JSON.parse(g) as Partial<GhConfig>) })
      } catch {
        /* ignore */
      }
    }
    // 隐藏入口：Ctrl+Shift+E 切换编辑模式；也支持 ?edit=1
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && (e.key === 'E' || e.key === 'e')) {
        e.preventDefault()
        setEditMode((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    if (new URLSearchParams(window.location.search).get('edit') === '1') setEditMode(true)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const persistLocal = useCallback((next: SiteData) => {
    localStorage.setItem(LS_DATA, JSON.stringify(next))
    setHasLocal(true)
  }, [])

  const update = useCallback(
    (mutator: (draft: SiteData) => void) => {
      setData((prev) => {
        const next = clone(prev)
        mutator(next)
        persistLocal(next)
        return next
      })
    },
    [persistLocal],
  )

  const replace = useCallback(
    (next: SiteData) => {
      setData(clone(next))
      persistLocal(next)
    },
    [persistLocal],
  )

  const saveGh = useCallback((c: GhConfig) => {
    setGh(c)
    localStorage.setItem(LS_GH, JSON.stringify(c))
  }, [])

  const resetLocal = useCallback(() => {
    localStorage.removeItem(LS_DATA)
    setHasLocal(false)
    fetch(`${DATA_URL}?t=${Date.now()}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => setData((j as SiteData) ?? defaultData))
      .catch(() => setData(defaultData))
  }, [])

  const exportJson = useCallback(() => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'content.json'
    a.click()
    URL.revokeObjectURL(url)
  }, [data])

  const importJson = useCallback(
    async (file: File) => {
      const text = await file.text()
      replace(JSON.parse(text) as SiteData)
    },
    [replace],
  )

  /** 通过 GitHub REST API 把当前内容 commit 回仓库 */
  const publish = useCallback(async () => {
    if (!gh.owner || !gh.repo || !gh.token) {
      throw new Error('请先在「设置」中填写仓库 owner / repo / Token')
    }
    setPublishing(true)
    try {
      const base = `https://api.github.com/repos/${gh.owner}/${gh.repo}/contents/${gh.path}`
      const headers = {
        Authorization: `Bearer ${gh.token}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json',
      }
      // 先取现有文件 sha（不存在则新建）
      let sha: string | undefined
      const getRes = await fetch(`${base}?ref=${encodeURIComponent(gh.branch)}`, { headers })
      if (getRes.ok) {
        sha = ((await getRes.json()) as { sha: string }).sha
      } else if (getRes.status !== 404) {
        throw new Error(`读取文件失败 (${getRes.status})：请检查仓库、分支与 Token 权限`)
      }

      const putRes = await fetch(base, {
        method: 'PUT',
        headers,
        body: JSON.stringify({
          message: gh.message || '更新课题组网站内容',
          content: toBase64Utf8(JSON.stringify(data, null, 2)),
          branch: gh.branch,
          ...(sha ? { sha } : {}),
        }),
      })
      if (!putRes.ok) {
        const err = (await putRes.json().catch(() => ({}))) as { message?: string }
        throw new Error(`提交失败 (${putRes.status})：${err.message ?? '未知错误'}`)
      }
      return '已提交到 GitHub，站点将在 1-2 分钟后自动更新'
    } finally {
      setPublishing(false)
    }
  }, [gh, data])

  const value = useMemo<DataCtx>(
    () => ({
      data,
      update,
      replace,
      editMode,
      setEditMode,
      hasLocal,
      gh,
      saveGh,
      publish,
      publishing,
      exportJson,
      importJson,
      resetLocal,
    }),
    [data, update, replace, editMode, hasLocal, gh, saveGh, publish, publishing, exportJson, importJson, resetLocal],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useData(): DataCtx {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useData 必须在 DataProvider 内使用')
  return ctx
}
