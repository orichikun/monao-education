import { CheckCircle } from 'lucide-react'
import PageHero from '../../components/shared/PageHero'

export default function CrashCourse() {
  return (
    <div>
      <PageHero
        title="IELTS Crash Course"
        subtitle="Language Program — IELTS Course"
        description="A fast-paced crash course for quick IELTS preparation with focused coaching."
        breadcrumbs={[
          { name: 'Language Program' },
          { name: 'IELTS Course', path: '/ielts-course' },
          { name: 'Crash Course' },
        ]}
      />
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">IELTS Crash Course</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            Our IELTS Crash Course is designed for students who need quick but effective preparation for their upcoming IELTS exam. In a condensed timeframe, we cover all essential exam strategies, techniques, and practice to maximize your band score.
          </p>

          <h3 className="text-xl font-bold text-gray-800 mb-4">Crash Course Features</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {[
              'Quick revision of all IELTS modules',
              'Exam strategies and time management tips',
              'Practice tests under timed conditions',
              'Score improvement techniques',
              'Key vocabulary and grammar crash review',
              'Speaking test simulation',
              'Writing task shortcuts and templates',
              'Last-minute exam tips and confidence building',
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 bg-gray-50 rounded-lg px-4 py-3">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                <span className="text-gray-700 text-sm">{item}</span>
              </div>
            ))}
          </div>

          <div className="bg-blue-50 rounded-xl p-8 text-center">
            <h3 className="text-xl font-bold text-gray-800 mb-3">Short on Time? We've Got You Covered</h3>
            <p className="text-gray-600 text-sm mb-5">Our crash course helps you prepare effectively even with limited time.</p>
            <a href="#consultation" className="inline-flex items-center gap-2 bg-primary-light hover:bg-primary text-white font-semibold px-8 py-3 rounded-full transition-colors text-sm">
              Get Free Consultation
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
