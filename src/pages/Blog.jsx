import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Search,
  X,
  LayoutGrid,
  List,
  RotateCcw,
  FileSearch,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react'
import data from '../data/posts.json'
import ArticleCard from '../components/ArticleCard'

export default function Blog() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [view, setView] = useState('grid')
  const [query, setQuery] = useState(searchParams.get('search') || '')

  const activeCat = searchParams.get('category') || 'all'
  const page = Math.max(1, Number(searchParams.get('page')) || 1)
  const { posts, categories } = data
  const limit = 6

  useEffect(() => {
    const q = searchParams.get('search') || ''
    if (q !== query) {
      setQuery(q)
    }
  }, [searchParams])

  function selectCategory(cat) {
    const next = new URLSearchParams(searchParams)
    next.delete('page')
    if (cat === 'all') {
      next.delete('category')
    } else {
      next.set('category', cat)
    }
    setSearchParams(next)
  }

  function handleSearch(val) {
    setQuery(val)
    const next = new URLSearchParams(searchParams)
    next.delete('page')
    if (val) {
      next.set('search', val)
    } else {
      next.delete('search')
    }
    setSearchParams(next, { replace: true })
  }

  function resetAll() {
    setQuery('')
    setSearchParams({})
  }

  function changePage(nextPage) {
    const next = new URLSearchParams(searchParams)
    if (nextPage <= 1) {
      next.delete('page')
    } else {
      next.set('page', String(nextPage))
    }
    setSearchParams(next)

    const el = document.getElementById('blog-results')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const term = query.trim().toLowerCase()
  const filtered = []

  for (let i = 0; i < posts.length; i++) {
    const p = posts[i]
    if (activeCat !== 'all' && p.category !== activeCat) continue

    if (term) {
      const hit =
        p.title.toLowerCase().includes(term) ||
        p.excerpt.toLowerCase().includes(term) ||
        p.content.toLowerCase().includes(term) ||
        p.author.name.toLowerCase().includes(term) ||
        (p.tags && p.tags.join(' ').toLowerCase().includes(term))

      if (!hit) continue
    }

    filtered.push(p)
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / limit))
  const currentPage = Math.min(page, totalPages)
  const offset = (currentPage - 1) * limit
  const pagePosts = filtered.slice(offset, offset + limit)

  const pageNumbers = []
  for (let n = 1; n <= totalPages; n++) {
    pageNumbers.push(n)
  }

  const isFiltered = activeCat !== 'all' || query.trim() !== ''

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <section className="bg-[#0a0a0a] bg-grid-pattern py-16 border-b border-[#262626] text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="section-label mb-4">مدونتنا</span>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            استكشف <span className="gradient-text">مقالاتنا</span>
          </h1>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
            اكتشف الدروس والرؤى وأفضل الممارسات في عالم التصوير الفوتوغرافي
          </p>
        </div>
      </section>

      <div className="sticky top-20 z-40 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4">
            <div className="relative w-full lg:w-80">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="ابحث في المقالات..."
                className="input-dark pr-12 pl-10 py-3 text-sm"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => handleSearch('')}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2">
              <button
                type="button"
                onClick={() => selectCategory('all')}
                className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${
                  activeCat === 'all'
                    ? 'bg-gradient-to-r from-orange-500 to-orange-600 border-orange-500 text-white'
                    : 'bg-[#161616] border-[#262626] text-neutral-400 hover:text-white'
                }`}
              >
                جميع المقالات
              </button>

              {categories.map((cat) => (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => selectCategory(cat.name)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${
                    activeCat === cat.name
                      ? 'bg-gradient-to-r from-orange-500 to-orange-600 border-orange-500 text-white'
                      : 'bg-[#161616] border-[#262626] text-neutral-400 hover:text-white'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section
        id="blog-results"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 scroll-mt-36"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-5 border-b border-[#262626]">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-neutral-300 text-sm md:text-base">
              عرض <span className="text-orange-400 font-bold">{filtered.length}</span> مقالات
              {activeCat !== 'all' && (
                <span>
                  {' '}
                  في <strong className="text-white">{activeCat}</strong>
                </span>
              )}
            </p>

            {isFiltered && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold text-orange-400 bg-orange-500/10 border border-orange-500/25 hover:bg-orange-500/20"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>مسح الفلاتر</span>
              </button>
            )}
          </div>

          <div className="inline-flex items-center bg-[#161616] border border-[#262626] rounded-xl p-1 gap-1 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => setView('grid')}
              title="عرض شبكي"
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                view === 'grid' ? 'bg-orange-500 text-white' : 'text-neutral-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span>عرض شبكي</span>
            </button>
            <button
              type="button"
              onClick={() => setView('list')}
              title="عرض قائمة"
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                view === 'list' ? 'bg-orange-500 text-white' : 'text-neutral-400 hover:text-white'
              }`}
            >
              <List className="w-4 h-4" />
              <span>عرض قائمة</span>
            </button>
          </div>
        </div>

        {pagePosts.length === 0 ? (
          <div className="glass-card py-16 px-6 text-center max-w-lg mx-auto my-8">
            <div className="w-16 h-16 rounded-2xl bg-orange-500/10 border border-orange-500/25 text-orange-400 flex items-center justify-center mx-auto mb-4">
              <FileSearch className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-extrabold text-white mb-2">لا توجد مقالات</h2>
            <p className="text-neutral-400 mb-6">
              حاول تعديل البحث أو الفلتر للعثور على ما تبحث عنه.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="btn-primary py-2.5 px-6 text-sm gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>إعادة تعيين الفلاتر</span>
            </button>
          </div>
        ) : (
          <>
            <div
              className={
                view === 'grid'
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                  : 'flex flex-col gap-6'
              }
            >
              {pagePosts.map((post) => (
                <ArticleCard key={post.id} post={post} viewMode={view} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-14 flex flex-col items-center gap-3">
                <div className="flex items-center gap-2 flex-wrap justify-center">
                  <button
                    type="button"
                    onClick={() => changePage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors ${
                      currentPage === 1
                        ? 'bg-[#121212] border-[#222] text-neutral-600 cursor-not-allowed'
                        : 'bg-[#161616] border-[#262626] text-neutral-300 hover:border-orange-500 hover:text-orange-400'
                    }`}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  {pageNumbers.map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => changePage(num)}
                      className={`w-10 h-10 rounded-xl text-sm font-bold border transition-all ${
                        num === currentPage
                          ? 'bg-gradient-to-r from-orange-500 to-orange-600 border-orange-500 text-white'
                          : 'bg-[#161616] border-[#262626] text-neutral-400 hover:text-white hover:border-[#3a3a3a]'
                      }`}
                    >
                      {num}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => changePage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors ${
                      currentPage === totalPages
                        ? 'bg-[#121212] border-[#222] text-neutral-600 cursor-not-allowed'
                        : 'bg-[#161616] border-[#262626] text-neutral-300 hover:border-orange-500 hover:text-orange-400'
                    }`}
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                </div>

                <p className="text-sm text-neutral-500">
                  صفحة {currentPage} من {totalPages}
                </p>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  )
}
