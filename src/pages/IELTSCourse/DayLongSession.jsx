import { CheckCircle } from 'lucide-react'
import PageHero from '../../components/shared/PageHero'

export default function DayLongSession() {
  return (
    <div>
      <PageHero
        title="IELTS Day-Long Session Batch"
        subtitle="Language Program — IELTS Course"
        description="An intensive day-long IELTS preparation batch to maximize your learning."
        breadcrumbs={[
          { name: 'Language Program' },
          { name: 'IELTS Course', path: '/ielts-course' },
          { name: 'Day-Long Session' },
        ]}
      />
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">IELTS Day-Long Session Batch</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            Our Day-Long Session Batch is designed for students who want intensive, focused IELTS preparation. Spend a full day immersed in IELTS training with expert instructors covering all four modules with practical exercises and real-time feedback.
          </p>

          <h3 className="text-xl font-bold text-gray-800 mb-4">Session Features</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {[
              'Full-day intensive IELTS training sessions',
              'Focused module-wise training rotation',
              'Real-time practice and instant feedback',
              'Strategy and technique development workshops',
              'Mock tests under real exam conditions',
              'One-on-one speaking practice sessions',
              'Writing task evaluation and scoring',
              'Comprehensive study materials provided',
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 bg-gray-50 rounded-lg px-4 py-3">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                <span className="text-gray-700 text-sm">{item}</span>
              </div>
            ))}
          </div>

          <div className="bg-blue-50 rounded-xl p-8 text-center">
            <h3 className="text-xl font-bold text-gray-800 mb-3">Join the Intensive Batch</h3>
            <p className="text-gray-600 text-sm mb-5">Limited seats available. Reserve your spot in the next day-long session.</p>
            <a href="#consultation" className="inline-flex items-center gap-2 bg-primary-light hover:bg-primary text-white font-semibold px-8 py-3 rounded-full transition-colors text-sm">
              Get Free Consultation
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
