import { CheckCircle } from 'lucide-react'
import PageHero from '../../components/shared/PageHero'
import { courseIncludes } from '../../data/courses'

export default function N5N4() {
  return (
    <div>
      <PageHero
        title="Japanese N5+N4 Combined Course"
        subtitle="Language Program — Japanese Language"
        description="A comprehensive course covering both N5 and N4 levels, taking you from beginner to intermediate."
        breadcrumbs={[
          { name: 'Language Program' },
          { name: 'Japanese Language Course', path: '/japanese-language-course' },
          { name: 'N5+N4' },
        ]}
      />
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">About This Course</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            The N5+N4 combined course is designed for students who want a complete Japanese language journey from absolute beginner to intermediate level. This comprehensive program covers the entire JLPT N5 and N4 curriculum, preparing you for both the JLPT and NAT exams.
          </p>

          <h3 className="text-xl font-bold text-gray-800 mb-4">What You'll Learn</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {[
              'Japanese writing systems (Hiragana, Katakana, basic Kanji)',
              'Basic to intermediate grammar structures',
              'Essential vocabulary (800+ words)',
              'Reading comprehension skills',
              'Listening and speaking practice',
              'Cultural context and etiquette',
              'JLPT N5 and N4 exam preparation',
              'Real-world conversation skills',
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 bg-gray-50 rounded-lg px-4 py-3">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                <span className="text-gray-700 text-sm">{item}</span>
              </div>
            ))}
          </div>

          <h3 className="text-xl font-bold text-gray-800 mb-4">Course Includes</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
            {courseIncludes.map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                {item}
              </div>
            ))}
          </div>

          <div className="bg-blue-50 rounded-xl p-8 text-center">
            <h3 className="text-xl font-bold text-gray-800 mb-3">Ready to Start?</h3>
            <p className="text-gray-600 text-sm mb-5">Enroll in the N5+N4 combined course and begin your Japanese language journey today.</p>
            <a href="https://wa.me/1727418182" className="inline-flex items-center gap-2 bg-primary-light hover:bg-primary text-white font-semibold px-8 py-3 rounded-full transition-colors text-sm">
              Get Free Consultation
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
