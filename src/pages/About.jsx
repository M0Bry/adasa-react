import { Link } from 'react-router-dom'
import { Award, Target, Users, RefreshCw, Mail, BookOpen } from 'lucide-react'
import data from '../data/posts.json'

export default function About() {
  const { posts, siteInfo } = data

  const writers = []
  const seen = new Set()
  for (let i = 0; i < posts.length; i++) {
    const a = posts[i].author
    if (!seen.has(a.name)) {
      seen.add(a.name)
      writers.push(a)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <section className="bg-[#0a0a0a] bg-grid-pattern py-20 border-b border-[#262626] text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="section-label mb-4">من نحن</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
            مهمتنا هي <span className="gradient-text">الإعلام والإلهام</span>
          </h1>
          <p className="text-lg text-neutral-400 leading-relaxed mb-12">
            {siteInfo.description} نحن شغوفون بمشاركة المعرفة ومساعدة المصورين
            على تنمية مهاراتهم من خلال محتوى عالي الجودة.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="glass-card p-6">
              <div className="text-3xl font-black gradient-text">+2مليون</div>
              <div className="text-sm text-neutral-400 mt-1">قارئ شهرياً</div>
            </div>
            <div className="glass-card p-6">
              <div className="text-3xl font-black gradient-text">+500</div>
              <div className="text-sm text-neutral-400 mt-1">مقالة منشورة</div>
            </div>
            <div className="glass-card p-6">
              <div className="text-3xl font-black gradient-text">+50</div>
              <div className="text-sm text-neutral-400 mt-1">كاتب خبير</div>
            </div>
            <div className="glass-card p-6">
              <div className="text-3xl font-black gradient-text">+15</div>
              <div className="text-sm text-neutral-400 mt-1">تصنيف</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#111] border-b border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-white">قيمنا</h2>
            <p className="text-neutral-400 mt-2">المبادئ التي توجه كل ما نقوم بإنشائه</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card p-7 text-center">
              <div className="w-14 h-14 rounded-2xl bg-orange-500/10 border border-orange-500/25 text-orange-400 flex items-center justify-center mx-auto mb-4">
                <Award className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-extrabold text-white mb-2">الجودة أولاً</h3>
              <p className="text-sm text-neutral-400">محتوى مدروس ومكتوب بخبرة</p>
            </div>

            <div className="card p-7 text-center">
              <div className="w-14 h-14 rounded-2xl bg-orange-500/10 border border-orange-500/25 text-orange-400 flex items-center justify-center mx-auto mb-4">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-extrabold text-white mb-2">تركيز عملي</h3>
              <p className="text-sm text-neutral-400">أمثلة واقعية يمكنك تطبيقها اليوم</p>
            </div>

            <div className="card p-7 text-center">
              <div className="w-14 h-14 rounded-2xl bg-orange-500/10 border border-orange-500/25 text-orange-400 flex items-center justify-center mx-auto mb-4">
                <Users className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-extrabold text-white mb-2">المجتمع</h3>
              <p className="text-sm text-neutral-400">تعلم مع آلاف المصورين</p>
            </div>

            <div className="card p-7 text-center">
              <div className="w-14 h-14 rounded-2xl bg-orange-500/10 border border-orange-500/25 text-orange-400 flex items-center justify-center mx-auto mb-4">
                <RefreshCw className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-extrabold text-white mb-2">دائماً محدث</h3>
              <p className="text-sm text-neutral-400">أحدث الاتجاهات وأفضل الممارسات</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-label mb-3">فريقنا</span>
            <h2 className="text-3xl md:text-4xl font-black text-white">تعرف على كتابنا</h2>
            <p className="text-neutral-400 mt-2 max-w-2xl mx-auto">
              فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {writers.map((w) => (
              <Link
                key={w.name}
                to={`/blog?search=${encodeURIComponent(w.name)}`}
                className="card p-5 text-center group"
              >
                <img
                  src={w.avatar}
                  alt={w.name}
                  className="w-20 h-20 rounded-full object-cover mx-auto mb-3 border-2 border-[#2a2a2a] group-hover:border-orange-500 transition-colors"
                />
                <h3 className="font-extrabold text-white group-hover:text-orange-400 transition-colors">
                  {w.name}
                </h3>
                <p className="text-xs text-neutral-400 mt-1">{w.role}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#111] border-t border-[#262626] text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            لديك أسئلة؟ دعنا نتحدث!
          </h2>
          <p className="text-neutral-400 text-lg mb-8">
            نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة،
            أو تريد فقط إلقاء التحية، لا تتردد في التواصل.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href={`mailto:${siteInfo.email}`} className="btn-primary gap-2">
              <Mail className="w-5 h-5" />
              <span>تواصل معنا</span>
            </a>
            <Link to="/blog" className="btn-secondary gap-2">
              <BookOpen className="w-5 h-5" />
              <span>تصفح المقالات</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
