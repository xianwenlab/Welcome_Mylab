import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { useData } from '../data/DataContext'

const navItems = [
  { to: '/', label: '首页' },
  { to: '/research', label: '研究方向' },
  { to: '/publications', label: '论文发表' },
  { to: '/team', label: '团队成员' },
  { to: '/platform', label: '分析平台' },
  { to: '/news', label: '新闻动态' },
]

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { data } = useData()
  const { groupInfo } = data

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-2 text-2xl tracking-wide transition-colors duration-200 border-b-2 ${
      isActive
        ? 'border-gold text-gold font-medium'
        : 'border-transparent text-ink/80 hover:text-gold'
    }`

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-paper/85 backdrop-blur border-b border-mist/80">
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 group">
            <span className="seal w-11 h-11 rounded text-xl group-hover:scale-105 transition-transform">研</span>
            <span className="font-serif font-bold text-3xl group-hover:text-gold transition-colors">
              {groupInfo.name}
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass} end={item.to === '/'}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <button
            className="md:hidden p-2 rounded hover:bg-mist transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="打开菜单"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
        {open && (
          <nav className="md:hidden border-t border-mist bg-paper px-4 py-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block py-3 px-2 border-b border-mist last:border-0 text-sm ${
                    isActive ? 'text-gold font-medium' : 'text-ink'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-ink text-paper/80 mt-20">
        <div className="max-w-6xl mx-auto px-4 py-10 grid gap-8 md:grid-cols-3 text-sm">
          <div>
            <p className="font-serif font-bold text-paper mb-2">{groupInfo.name}</p>
            <p className="opacity-70">{groupInfo.nameEn}</p>
            <p className="mt-3 opacity-70">{groupInfo.university} {groupInfo.department}</p>
          </div>
          <div>
            <p className="font-medium text-paper mb-2">联系方式</p>
            {groupInfo.email && <p className="opacity-70">Email: {groupInfo.email}</p>}
            {groupInfo.address && <p className="opacity-70 mt-1">地址: {groupInfo.address}</p>}
          </div>
          <div>
            <p className="font-medium text-paper mb-2">快速导航</p>
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="block py-0.5 opacity-70 hover:opacity-100 hover:text-gold transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="border-t border-paper/10 py-4 text-center text-xs opacity-50">
          © {new Date().getFullYear()} {groupInfo.name} · All Rights Reserved
        </div>
      </footer>
    </div>
  )
}
