import { CheckCircle } from 'lucide-react'
import PageHero from '../../components/shared/PageHero'
import { courseIncludes } from '../../data/courses'

export default function N5() {
  return (
    <div>
      <PageHero
        title="Japanese Language N5 Course"
        subtitle="Language Program — Japanese Language"
        description="Start your Japanese journey with our beginner-level N5 course."
        breadcrumbs={[
          { name: 'Language Program' },
          { name: 'Japanese Language Course', path: '/japanese-language-course' },
          { name: 'N5' },
        ]}
      />
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Japanese Language N5 Course</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            Our Japanese Language N5 course starts with the basics, focusing on the N5 level of proficiency. This level is designed for students who have yet to gain prior knowledge of the Japanese language. The course includes fundamentals of the Japanese language, including basic vocabulary, grammar structures, and essential expressions.
          </p>

          <h3 className="text-xl font-bold text-gray-800 mb-4">What You'll Learn</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {[
              'Hiragana and Katakana writing systems',
              'Basic Kanji characters (100+)',
              'Essential grammar patterns',
              'Basic vocabulary (800 words)',
              'Reading and writing practice',
              'Listening comprehension',
              'Basic conversation skills',
              'JLPT N5 exam preparation',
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
            <h3 className="text-xl font-bold text-gray-800 mb-3">Begin Your Japanese Journey</h3>
            <p className="text-gray-600 text-sm mb-5">Start with N5 and build a strong foundation in the Japanese language.</p>
            <a href="https://wa.me/1727418182" className="inline-flex items-center gap-2 bg-primary-light hover:bg-primary text-white font-semibold px-8 py-3 rounded-full transition-colors text-sm">
              Get Free Consultation
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
