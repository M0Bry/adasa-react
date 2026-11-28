import { Link } from 'react-router-dom'
import { AlertCircle } from 'lucide-react'
import data from '../data/posts.json'

export default function Terms() {
  const { siteInfo } = data

  return (
    <div className="min-h-screen bg-[#0a0a0a] py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="section-label mb-3">الشروط والأحكام</span>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3">
            شروط <span className="gradient-text">الخدمة</span>
          </h1>
          <p className="text-neutral-400">آخر تحديث: 15 يناير 2026</p>
        </div>

        <div className="glass-card p-6 mb-8 border border-orange-500/25 flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-orange-500/15 text-orange-400 flex items-center justify-center shrink-0">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-white mb-1">إشعار مهم</h2>
            <p className="text-sm text-neutral-400">
              يرجى قراءة شروط الخدمة هذه بعناية قبل استخدام موقعنا. بالوصول أو
              استخدام عدسة، فإنك توافق على الالتزام بهذه الشروط.
            </p>
          </div>
        </div>

        <div className="space-y-5">
          <div className="glass-card p-6 md:p-7">
            <h2 className="text-xl font-extrabold text-white mb-3 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-400 flex items-center justify-center text-sm font-black">
                1
              </span>
              <span>الموافقة على الشروط</span>
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              بالوصول أو استخدام عدسة، فإنك توافق على الالتزام بشروط الخدمة هذه وجميع القوانين واللوائح المعمول بها.
            </p>
          </div>

          <div className="glass-card p-6 md:p-7">
            <h2 className="text-xl font-extrabold text-white mb-3 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-400 flex items-center justify-center text-sm font-black">
                2
              </span>
              <span>رخصة الاستخدام</span>
            </h2>
            <p className="text-neutral-300 leading-relaxed mb-2">
              يُمنح الإذن للوصول المؤقت إلى المواد على موقع عدسة للعرض الشخصي غير التجاري فقط. بموجب هذا الترخيص لا يجوز لك:
            </p>
            <ul className="space-y-2 text-neutral-300 list-disc list-inside">
              <li>تعديل أو نسخ المواد</li>
              <li>استخدام المواد لأي غرض تجاري أو للعرض العام</li>
              <li>محاولة فك أو عكس هندسة أي برنامج على الموقع</li>
              <li>إزالة أي حقوق نشر أو علامات ملكية من المواد</li>
              <li>نقل المواد إلى شخص آخر أو نسخها على أي خادم آخر</li>
            </ul>
          </div>

          <div className="glass-card p-6 md:p-7">
            <h2 className="text-xl font-extrabold text-white mb-3 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-400 flex items-center justify-center text-sm font-black">
                3
              </span>
              <span>إخلاء المسؤولية</span>
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              المواد الموجودة على موقع عدسة مقدمة على أساس "كما هي". عدسة لا يقدم أي ضمانات، صريحة أو ضمنية.
            </p>
          </div>

          <div className="glass-card p-6 md:p-7">
            <h2 className="text-xl font-extrabold text-white mb-3 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-400 flex items-center justify-center text-sm font-black">
                4
              </span>
              <span>القيود</span>
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              في أي حال من الأحوال، لن يكون عدسة أو مورديه مسؤولين عن أي أضرار ناتجة عن استخدام أو عدم القدرة على استخدام المواد على الموقع.
            </p>
          </div>

          <div className="glass-card p-6 md:p-7">
            <h2 className="text-xl font-extrabold text-white mb-3 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-400 flex items-center justify-center text-sm font-black">
                5
              </span>
              <span>محتوى المستخدم</span>
            </h2>
            <p className="text-neutral-300 leading-relaxed mb-2">
              إذا نشرت محتوى على موقعنا، فإنك تمنحنا ترخيصاً غير حصري وعالمي ومجاني لاستخدام هذا المحتوى. يجب ألا يكون محتواك:
            </p>
            <ul className="space-y-2 text-neutral-300 list-disc list-inside">
              <li>تشهيرياً أو فاحشاً أو مسيئاً</li>
              <li>منتهكاً لحقوق الملكية الفكرية للآخرين</li>
              <li>محتوياً على فيروسات أو أكواد ضارة</li>
              <li>منتهكاً لأي قوانين أو لوائح معمول بها</li>
              <li>إعلاناً عن منتجات أو خدمات غير مصرح بها</li>
            </ul>
          </div>

          <div className="glass-card p-6 md:p-7">
            <h2 className="text-xl font-extrabold text-white mb-3 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-400 flex items-center justify-center text-sm font-black">
                6
              </span>
              <span>التعديلات</span>
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              قد يراجع عدسة شروط الخدمة هذه في أي وقت دون إشعار. باستخدام هذا الموقع، فإنك توافق على الالتزام بالنسخة الحالية.
            </p>
          </div>

          <div className="glass-card p-6 md:p-7">
            <h2 className="text-xl font-extrabold text-white mb-3 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-400 flex items-center justify-center text-sm font-black">
                7
              </span>
              <span>معلومات الاتصال</span>
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              إذا كان لديك أي أسئلة حول شروط الخدمة هذه، يرجى التواصل معنا: {siteInfo.email}
            </p>
          </div>
        </div>

        <p className="text-center text-sm text-neutral-400 mt-10">
          باستخدام موقعنا، فإنك توافق على شروط الخدمة هذه. انظر أيضاً{' '}
          <Link to="/privacy" className="text-orange-400 hover:underline">
            سياسة الخصوصية
          </Link>
          .
        </p>
      </div>
    </div>
  )
}
