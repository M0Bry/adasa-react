import { Link } from 'react-router-dom'
import { Home, BookOpen, Frown } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-[80vh] bg-[#0a0a0a] bg-grid-pattern flex items-center justify-center px-4 py-20">
      <div className="max-w-xl w-full text-center">
        <h1 className="text-[120px] md:text-[170px] font-black leading-none gradient-text mb-4">
          404
        </h1>

        <div className="w-20 h-20 mx-auto mb-7 rounded-2xl bg-[#161616] border border-[#2a2a2a] flex items-center justify-center">
          <Frown className="w-10 h-10 text-orange-500" />
        </div>

        <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-3">
          عفواً! الصفحة غير موجودة
        </h2>

        <p className="text-neutral-400 text-base md:text-lg mb-8">
          الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار الصحيح.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <Link to="/" className="btn-primary gap-2 w-full sm:w-auto">
            <Home className="w-5 h-5" />
            <span>الذهاب للرئيسية</span>
          </Link>
          <Link to="/blog" className="btn-secondary gap-2 w-full sm:w-auto">
            <BookOpen className="w-5 h-5" />
            <span>تصفح المقالات</span>
          </Link>
        </div>

        <div className="pt-6 border-t border-[#262626] text-sm text-neutral-500">
          <p className="mb-2">قد تجد هذه مفيدة:</p>
          <div className="flex items-center justify-center gap-4 text-neutral-400">
            <Link to="/blog" className="hover:text-orange-400">
              المدونة
            </Link>
            <span>•</span>
            <Link to="/about" className="hover:text-orange-400">
              من نحن
            </Link>
            <span>•</span>
            <Link to="/privacy" className="hover:text-orange-400">
              الخصوصية
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
