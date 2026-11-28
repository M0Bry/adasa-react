import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  BookOpen,
  Users,
  FolderOpen,
  PenTool,
  Mail,
  Sun,
  UserCheck,
  Mountain,
  Sliders,
  Camera,
  Sparkles,
  Clock,
} from 'lucide-react'
import data from '../data/posts.json'
import ArticleCard from '../components/ArticleCard'
import { formatDate, getCategoryBadge } from '../utils/helpers'

export default function Home() {
  const [email, setEmail] = useState('')
  const [saved, setSaved] = useState(false)

  const { posts, categories } = data

  const featured = []
  const recent = []
  for (let i = 0; i < posts.length; i++) {
    if (posts[i].featured && featured.length < 3) {
      featured.push(posts[i])
    } else if (!posts[i].featured && recent.length < 3) {
      recent.push(posts[i])
    }
  }

  function renderCatIcon(name) {
    if (name === 'إضاءة') return <Sun className="w-6 h-6" />
    if (name === 'بورتريه') return <UserCheck className="w-6 h-6" />
    if (name === 'مناظر طبيعية') return <Mountain className="w-6 h-6" />
    if (name === 'تقنيات') return <Sliders className="w-6 h-6" />
    if (name === 'معدات') return <Camera className="w-6 h-6" />
    return <Sparkles className="w-6 h-6" />
  }

  function onSubscribe(e) {
    e.preventDefault()
    if (!email.trim()) return
    setSaved(true)
    setEmail('')
    setTimeout(() => setSaved(false), 4000)
  }

  return (
    <div>
      <section className="relative overflow-hidden bg-[#0a0a0a] bg-grid-pattern pt-16 pb-24 md:pt-24 md:pb-28 border-b border-[#262626]">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="section-label mb-6">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <span>مرحباً بك في عدسة</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight max-w-4xl mx-auto mb-6">
            اكتشف <span className="gradient-text">فن</span> التصوير الفوتوغرافي
          </h1>

          <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed mb-10">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link to="/blog" className="btn-primary gap-2 w-full sm:w-auto">
              <span>استكشف المقالات</span>
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <Link to="/about" className="btn-secondary w-full sm:w-auto">
              اعرف المزيد
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            <div className="glass-card p-5">
              <BookOpen className="w-5 h-5 text-orange-400 mx-auto mb-2" />
              <div className="text-2xl md:text-3xl font-black gradient-text">+50</div>
              <div className="text-xs md:text-sm text-neutral-400 mt-1">مقالة</div>
            </div>
            <div className="glass-card p-5">
              <Users className="w-5 h-5 text-orange-400 mx-auto mb-2" />
              <div className="text-2xl md:text-3xl font-black gradient-text">+10ألف</div>
              <div className="text-xs md:text-sm text-neutral-400 mt-1">قارئ</div>
            </div>
            <div className="glass-card p-5">
              <FolderOpen className="w-5 h-5 text-orange-400 mx-auto mb-2" />
              <div className="text-2xl md:text-3xl font-black gradient-text">
                {categories.length}
              </div>
              <div className="text-xs md:text-sm text-neutral-400 mt-1">تصنيفات</div>
            </div>
            <div className="glass-card p-5">
              <PenTool className="w-5 h-5 text-orange-400 mx-auto mb-2" />
              <div className="text-2xl md:text-3xl font-black gradient-text">6</div>
              <div className="text-xs md:text-sm text-neutral-400 mt-1">كاتب</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
            <div>
              <span className="section-label mb-3">مميز</span>
              <h2 className="text-3xl md:text-4xl font-black text-white">مقالات مختارة</h2>
              <p className="text-neutral-400 mt-2">محتوى منتقى لبدء رحلة تعلمك</p>
            </div>

            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl font-bold text-sm hover:-translate-y-0.5 transition-all"
            >
              <span>عرض الكل</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-6">
            {featured.map((post) => (
              <article key={post.id} className="card group">
                <Link
                  to={`/blog/${post.slug}`}
                  className="grid grid-cols-1 md:grid-cols-2 items-stretch"
                >
                  <div className="relative h-64 md:h-[330px] img-zoom bg-[#111]">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-orange-500 to-amber-500 text-white">
                      <Sparkles className="w-3.5 h-3.5" />
                      مميز
                    </span>
                  </div>

                  <div className="p-7 md:p-9 flex flex-col justify-between gap-5">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold border ${getCategoryBadge(
                            post.category
                          )}`}
                        >
                          {post.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-neutral-400">
                          <Clock className="w-3.5 h-3.5 text-orange-400" />
                          {post.readTime}
                        </span>
                      </div>

                      <h3 className="text-2xl md:text-3xl font-extrabold text-white group-hover:text-orange-400 transition-colors mb-3">
                        {post.title}
                      </h3>

                      <p className="text-neutral-400 leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#262626] flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img
                          src={post.author.avatar}
                          alt={post.author.name}
                          className="w-10 h-10 rounded-full object-cover border border-orange-500/40"
                        />
                        <div>
                          <p className="text-sm font-bold text-white">{post.author.name}</p>
                          <p className="text-xs text-neutral-500">{formatDate(post.date)}</p>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-400">
                        <span>اقرأ المقال</span>
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#111] border-y border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-label mb-3">التصنيفات</span>
            <h2 className="text-3xl md:text-4xl font-black text-white">استكشف حسب الموضوع</h2>
            <p className="text-neutral-400 mt-2">اعثر على محتوى مصمم حسب اهتماماتك</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5">
            {categories.map((cat) => {
              const total = posts.filter((p) => p.category === cat.name).length
              return (
                <Link
                  key={cat.name}
                  to={`/blog?category=${encodeURIComponent(cat.name)}`}
                  className="group p-6 rounded-2xl bg-[#161616] border border-[#262626] hover:border-orange-500/50 transition-all hover:-translate-y-1"
                >
                  <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/25 text-orange-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    {renderCatIcon(cat.name)}
                  </div>
                  <h3 className="text-lg font-extrabold text-white group-hover:text-orange-400 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-neutral-400 mt-1">{total} مقالة</p>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
            <div>
              <span className="section-label mb-3">الأحدث</span>
              <h2 className="text-3xl md:text-4xl font-black text-white">أحدث المقالات</h2>
              <p className="text-neutral-400 mt-2">محتوى جديد طازج من المطبعة</p>
            </div>

            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-orange-500 font-bold hover:text-orange-400"
            >
              <span>عرض جميع المقالات</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recent.map((post) => (
              <ArticleCard key={post.id} post={post} viewMode="grid" />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#111] border-t border-[#262626]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-8 md:p-12 text-center">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center mx-auto mb-5">
              <Mail className="w-7 h-7 text-white" />
            </div>

            <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
              اشترك في <span className="gradient-text">نشرتنا الإخبارية</span>
            </h2>
            <p className="text-neutral-400 max-w-xl mx-auto mb-7">
              احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني
            </p>

            <form
              onSubmit={onSubscribe}
              className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-6"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="أدخل بريدك الإلكتروني"
                className="input-dark flex-1 py-3.5"
              />
              <button
                type="submit"
                className="btn-primary py-3.5 px-7 rounded-xl whitespace-nowrap"
              >
                اشترك الآن
              </button>
            </form>

            {saved && (
              <p className="text-emerald-400 text-sm font-medium mb-4">
                تم اشتراكك بنجاح في النشرة الإخبارية!
              </p>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3 text-xs md:text-sm text-neutral-400">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2 space-x-reverse">
                  {posts.slice(0, 3).map((p) => (
                    <img
                      key={p.id}
                      src={p.author.avatar}
                      alt={p.author.name}
                      className="w-7 h-7 rounded-full border-2 border-[#161616] object-cover"
                    />
                  ))}
                </div>
                <span>انضم لـ +10,000 مصور</span>
              </div>
              <span>•</span>
              <span>بدون إزعاج</span>
              <span>•</span>
              <span>إلغاء الاشتراك في أي وقت</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
