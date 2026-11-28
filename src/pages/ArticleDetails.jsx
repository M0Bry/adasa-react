import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  Calendar,
  Clock,
  ChevronLeft,
  Tag,
  Share2,
  Link2,
  Check,
  BookOpen,
  ArrowLeft,
} from 'lucide-react'
import data from '../data/posts.json'
import { formatDate, getCategoryBadge } from '../utils/helpers'
import ArticleCard from '../components/ArticleCard'
import NotFound from './NotFound'

export default function ArticleDetails() {
  const { slug } = useParams()
  const [copied, setCopied] = useState(false)
  const [pageUrl, setPageUrl] = useState('')

  useEffect(() => {
    setPageUrl(window.location.href)
  }, [slug])

  const { posts } = data
  const post = posts.find((item) => item.slug === slug)

  if (!post) {
    return <NotFound />
  }

  const blocks = []
  const toc = []
  const parts = post.content.split('\n\n')

  for (let i = 0; i < parts.length; i++) {
    const chunk = parts[i].trim()
    if (!chunk) continue

    if (chunk.startsWith('## ')) {
      const id = `sec-${toc.length + 1}`
      const h = { type: 'heading', id, text: chunk.slice(3) }
      blocks.push(h)
      toc.push(h)
    } else {
      blocks.push({ type: 'paragraph', text: chunk })
    }
  }

  const related = posts
    .filter((p) => p.id !== post.id && p.category === post.category)
    .slice(0, 3)

  if (related.length < 3) {
    for (let i = 0; i < posts.length && related.length < 3; i++) {
      if (posts[i].id !== post.id && posts[i].category !== post.category) {
        related.push(posts[i])
      }
    }
  }

  function copyLink() {
    const url = window.location.href
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {})
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <article className="min-h-screen bg-[#0a0a0a]">
      <header className="relative overflow-hidden border-b border-[#262626]">
        <div className="absolute inset-0">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover opacity-30 blur-[2px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-[#0a0a0a]/60" />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 md:pt-14 md:pb-20">
          <div className="flex flex-wrap items-center gap-2 text-xs md:text-sm text-neutral-400 mb-7">
            <Link to="/" className="hover:text-orange-400">
              الرئيسية
            </Link>
            <ChevronLeft className="w-4 h-4 text-neutral-600" />
            <Link to="/blog" className="hover:text-orange-400">
              المدونة
            </Link>
            <ChevronLeft className="w-4 h-4 text-neutral-600" />
            <Link
              to={`/blog?category=${encodeURIComponent(post.category)}`}
              className="text-orange-400 font-semibold"
            >
              {post.category}
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-5">
            <Link
              to={`/blog?category=${encodeURIComponent(post.category)}`}
              className={`px-3.5 py-1 rounded-full text-xs font-bold border ${getCategoryBadge(
                post.category
              )}`}
            >
              {post.category}
            </Link>
            <span className="inline-flex items-center gap-1.5 text-sm text-neutral-300">
              <Calendar className="w-4 h-4 text-orange-400" />
              {formatDate(post.date)}
            </span>
            <span className="text-neutral-600">•</span>
            <span className="inline-flex items-center gap-1.5 text-sm text-neutral-300">
              <Clock className="w-4 h-4 text-orange-400" />
              {post.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-7">
            {post.title}
          </h1>

          <div className="flex items-center gap-3.5">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-12 h-12 rounded-full object-cover border-2 border-orange-500/50"
            />
            <div>
              <p className="font-bold text-white">{post.author.name}</p>
              <p className="text-sm text-neutral-400">{post.author.role}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <div className="rounded-3xl overflow-hidden border border-[#262626] bg-[#111]">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-64 sm:h-80 md:h-[400px] object-cover"
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10 items-start">
          <div className="space-y-8 min-w-0">
            <blockquote className="p-6 rounded-2xl bg-[#141414] border-r-4 border-orange-500 border border-[#262626] text-neutral-200 text-lg leading-relaxed">
              "{post.excerpt}"
            </blockquote>

            <div className="space-y-5">
              {blocks.map((b, idx) =>
                b.type === 'heading' ? (
                  <h2
                    key={b.id}
                    id={b.id}
                    className="text-2xl md:text-3xl font-extrabold text-white pt-4 scroll-mt-28 flex items-center gap-3"
                  >
                    <span className="w-1.5 h-6 rounded-full bg-orange-500 shrink-0" />
                    <span>{b.text}</span>
                  </h2>
                ) : (
                  <p key={idx} className="text-neutral-300 text-base md:text-lg leading-relaxed">
                    {b.text}
                  </p>
                )
              )}
            </div>

            {post.tags && post.tags.length > 0 && (
              <div className="pt-8 border-t border-[#262626]">
                <h3 className="text-sm font-bold text-neutral-400 mb-3 flex items-center gap-2">
                  <Tag className="w-4 h-4 text-orange-400" />
                  <span>الوسوم</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Link
                      key={tag}
                      to={`/blog?search=${encodeURIComponent(tag)}`}
                      className="px-3.5 py-1.5 rounded-full text-sm bg-[#161616] border border-[#262626] text-neutral-400 hover:text-orange-400 hover:border-orange-500 transition-colors"
                    >
                      #{tag}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="p-6 rounded-2xl bg-[#141414] border border-[#262626] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Share2 className="w-5 h-5 text-orange-400" />
                <span className="font-bold text-white">شارك المقال</span>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={copyLink}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1c1c1c] border border-[#2d2d2d] text-sm font-semibold text-neutral-200 hover:border-orange-500"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-400">تم النسخ</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="w-4 h-4" />
                      <span>نسخ الرابط</span>
                    </>
                  )}
                </button>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(pageUrl)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-[#1c1c1c] border border-[#2d2d2d] text-sm font-semibold text-neutral-200 hover:border-orange-500"
                >
                  X / تويتر
                </a>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(post.title + ' ' + pageUrl)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-[#1c1c1c] border border-[#2d2d2d] text-sm font-semibold text-neutral-200 hover:border-orange-500"
                >
                  واتساب
                </a>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-[#141414] border border-[#262626] flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-20 h-20 rounded-2xl object-cover border-2 border-orange-500/40"
              />
              <div>
                <span className="text-xs font-bold text-orange-400">كاتب المقال</span>
                <h3 className="text-xl font-extrabold text-white mt-0.5">
                  {post.author.name}
                </h3>
                <p className="text-sm text-neutral-400">{post.author.role}</p>
                <p className="text-sm text-neutral-400 mt-2">
                  مصور محترف شغوف بمشاركة المعرفة والخبرات في عالم التصوير الفوتوغرافي.
                </p>
              </div>
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24">
            {toc.length > 0 && (
              <div className="glass-card p-6">
                <h3 className="font-extrabold text-white mb-4 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-orange-400" />
                  <span>محتويات المقال</span>
                </h3>
                <ul className="space-y-2.5">
                  {toc.map((h, i) => (
                    <li key={h.id}>
                      <a
                        href={`#${h.id}`}
                        className="flex items-start gap-2.5 text-sm text-neutral-400 hover:text-orange-400 transition-colors"
                      >
                        <span className="w-5 h-5 rounded bg-[#222] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <span>{h.text}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="glass-card p-5 grid grid-cols-2 gap-3 text-center">
              <div className="p-3 rounded-xl bg-[#111] border border-[#222]">
                <span className="text-xs text-neutral-500 block mb-1">وقت القراءة</span>
                <span className="text-sm font-bold text-white">{post.readTime}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#111] border border-[#222]">
                <span className="text-xs text-neutral-500 block mb-1">تاريخ النشر</span>
                <span className="text-sm font-bold text-white">{formatDate(post.date)}</span>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-orange-500/15 to-amber-500/5 border border-orange-500/30 text-center space-y-3">
              <h4 className="text-lg font-extrabold text-white">لا تفوّت جديدنا</h4>
              <p className="text-xs text-neutral-400">
                تصفح المزيد من الدروس والنصائح المتخصصة في عالم التصوير
              </p>
              <Link
                to="/blog"
                className="w-full btn-primary py-2.5 rounded-xl text-sm gap-2"
              >
                <span>تصفح المزيد</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      </div>

      <section className="py-16 bg-[#111] border-t border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-white">مقالات قد تعجبك</h2>
              <p className="text-neutral-400 mt-1">استكشف المزيد من المحتوى المميز</p>
            </div>
            <Link
              to="/blog"
              className="text-sm font-bold text-orange-400 hover:text-orange-300"
            >
              عرض الكل
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((item) => (
              <ArticleCard key={item.id} post={item} viewMode="grid" />
            ))}
          </div>
        </div>
      </section>
    </article>
  )
}
