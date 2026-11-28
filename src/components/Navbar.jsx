import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Search, Menu, X, Aperture, ArrowLeft } from 'lucide-react'
import data from '../data/posts.json'

const NAV_LINKS = [
  { path: '/', label: 'الرئيسية', end: true },
  { path: '/blog', label: 'المدونة', end: false },
  { path: '/about', label: 'من نحن', end: true },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [showSearch, setShowSearch] = useState(false)
  const [searchText, setSearchText] = useState('')
  const navigate = useNavigate()

  const { siteInfo } = data

  function submitSearch(e) {
    e.preventDefault()
    const term = searchText.trim()
    navigate(term ? `/blog?search=${encodeURIComponent(term)}` : '/blog')
    setShowSearch(false)
    setSearchText('')
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-[#262626]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3 group shrink-0"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">
              <Aperture className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-extrabold text-white block leading-none">
                {siteInfo.name}
              </span>
              <span className="text-[11px] text-orange-400 font-medium mt-1 hidden sm:block">
                {siteInfo.tagline}
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center bg-[#161616] border border-[#262626] rounded-full p-1.5 gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.end}
                className={({ isActive }) =>
                  `px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md shadow-orange-500/20'
                      : 'text-neutral-400 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {showSearch ? (
              <form onSubmit={submitSearch} className="relative w-56">
                <input
                  type="text"
                  autoFocus
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="ابحث..."
                  className="input-dark py-2 pr-4 pl-9 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowSearch(false)}
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setShowSearch(true)}
                title="بحث في المقالات"
                className="w-10 h-10 rounded-xl bg-[#161616] border border-[#262626] text-neutral-400 hover:text-orange-400 hover:border-orange-500/40 flex items-center justify-center transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>
            )}

            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm font-bold hover:-translate-y-0.5 transition-all"
            >
              <span>ابدأ القراءة</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-10 h-10 rounded-xl bg-[#161616] border border-[#262626] text-neutral-300 flex items-center justify-center"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-[#262626] bg-[#111] px-4 py-4 space-y-2">
          <form onSubmit={submitSearch} className="relative mb-3">
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="ابحث في المقالات..."
              className="input-dark py-2.5 pr-4 pl-10 text-sm"
            />
            <button
              type="submit"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>

          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.end}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-2.5 rounded-xl font-semibold ${
                  isActive
                    ? 'bg-orange-500/15 text-orange-400 border border-orange-500/30'
                    : 'text-neutral-300 hover:bg-[#1a1a1a]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  )
}
