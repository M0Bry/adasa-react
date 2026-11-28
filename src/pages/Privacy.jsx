import { Link } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import data from '../data/posts.json'

export default function Privacy() {
  const { siteInfo } = data

  return (
    <div className="min-h-screen bg-[#0a0a0a] py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="section-label mb-3">الخصوصية</span>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3">
            سياسة <span className="gradient-text">الخصوصية</span>
          </h1>
          <p className="text-neutral-400">آخر تحديث: 15 يناير 2026</p>
        </div>

        <div className="glass-card p-6 mb-8 border border-orange-500/25 flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-orange-500/15 text-orange-400 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-white mb-1">خصوصيتك تهمنا</h2>
            <p className="text-sm text-neutral-400">
              نحن ملتزمون بحماية معلوماتك الشخصية والشفافية بشأن ما نجمعه.
            </p>
          </div>
        </div>

        <div className="space-y-5">
          <div className="glass-card p-6 md:p-7">
            <h2 className="text-xl font-extrabold text-white mb-3 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-400 flex items-center justify-center text-sm font-black">
                1
              </span>
              <span>مقدمة</span>
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              مرحباً بك في عدسة. نحن نحترم خصوصيتك وملتزمون بحماية بياناتك الشخصية.
              ستعلمك سياسة الخصوصية هذه بكيفية العناية ببياناتك الشخصية عند زيارة
              موقعنا وتخبرك عن حقوق الخصوصية الخاصة بك.
            </p>
          </div>

          <div className="glass-card p-6 md:p-7">
            <h2 className="text-xl font-extrabold text-white mb-3 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-400 flex items-center justify-center text-sm font-black">
                2
              </span>
              <span>المعلومات التي نجمعها</span>
            </h2>
            <ul className="space-y-2 text-neutral-300 list-disc list-inside">
              <li>بيانات الهوية: تشمل الاسم الأول، الاسم الأخير، اسم المستخدم أو معرف مشابه.</li>
              <li>بيانات الاتصال: تشمل عنوان البريد الإلكتروني.</li>
              <li>البيانات التقنية: تشمل عنوان IP، نوع المتصفح، المنطقة الزمنية، ونظام التشغيل.</li>
              <li>بيانات الاستخدام: تشمل معلومات حول كيفية استخدامك لموقعنا وخدماتنا.</li>
            </ul>
          </div>

          <div className="glass-card p-6 md:p-7">
            <h2 className="text-xl font-extrabold text-white mb-3 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-400 flex items-center justify-center text-sm font-black">
                3
              </span>
              <span>كيف نستخدم معلوماتك</span>
            </h2>
            <ul className="space-y-2 text-neutral-300 list-disc list-inside">
              <li>لتقديم خدمتنا والحفاظ عليها</li>
              <li>لإخطارك بالتغييرات في خدمتنا</li>
              <li>لتقديم دعم العملاء</li>
              <li>لجمع تحليلات أو معلومات قيمة لتحسين خدمتنا</li>
              <li>لمراقبة استخدام خدمتنا</li>
              <li>لاكتشاف ومنع ومعالجة المشاكل التقنية</li>
            </ul>
          </div>

          <div className="glass-card p-6 md:p-7">
            <h2 className="text-xl font-extrabold text-white mb-3 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-400 flex items-center justify-center text-sm font-black">
                4
              </span>
              <span>ملفات تعريف الارتباط</span>
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              نستخدم ملفات تعريف الارتباط وتقنيات التتبع المشابهة لتتبع النشاط على موقعنا.
              يمكنك توجيه متصفحك لرفض جميع ملفات تعريف الارتباط أو للإشارة عند إرسال ملف تعريف ارتباط.
            </p>
          </div>

          <div className="glass-card p-6 md:p-7">
            <h2 className="text-xl font-extrabold text-white mb-3 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-400 flex items-center justify-center text-sm font-black">
                5
              </span>
              <span>أمان البيانات</span>
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              لقد وضعنا تدابير أمنية مناسبة لمنع فقدان بياناتك الشخصية أو استخدامها أو الوصول إليها بشكل غير مصرح به عن طريق الخطأ.
            </p>
          </div>

          <div className="glass-card p-6 md:p-7">
            <h2 className="text-xl font-extrabold text-white mb-3 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-400 flex items-center justify-center text-sm font-black">
                6
              </span>
              <span>حقوقك</span>
            </h2>
            <ul className="space-y-2 text-neutral-300 list-disc list-inside">
              <li>طلب الوصول إلى بياناتك الشخصية</li>
              <li>طلب تصحيح بياناتك الشخصية</li>
              <li>طلب مسح بياناتك الشخصية</li>
              <li>الاعتراض على معالجة بياناتك الشخصية</li>
              <li>طلب تقييد معالجة بياناتك الشخصية</li>
              <li>الحق في سحب الموافقة</li>
            </ul>
          </div>

          <div className="glass-card p-6 md:p-7">
            <h2 className="text-xl font-extrabold text-white mb-3 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-400 flex items-center justify-center text-sm font-black">
                7
              </span>
              <span>تواصل معنا</span>
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              إذا كان لديك أي أسئلة حول سياسة الخصوصية هذه، يرجى التواصل معنا: {siteInfo.email}
            </p>
          </div>
        </div>

        <p className="text-center text-sm text-neutral-400 mt-10">
          باستخدام موقعنا، فإنك توافق على سياسة الخصوصية هذه. انظر أيضاً{' '}
          <Link to="/terms" className="text-orange-400 hover:underline">
            شروط الخدمة
          </Link>
          .
        </p>
      </div>
    </div>
  )
}
