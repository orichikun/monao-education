import { CheckCircle } from 'lucide-react'
import PageHero from '../../components/shared/PageHero'

export default function RoadToIELTS() {
  return (
    <div>
      <PageHero
        title="Road to IELTS"
        subtitle="Language Program — IELTS Course"
        description="A comprehensive IELTS preparation program to take you from your current level to your target band score."
        breadcrumbs={[
          { name: 'Language Program' },
          { name: 'IELTS Course', path: '/ielts-course' },
          { name: 'Road to IELTS' },
        ]}
      />
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Road to IELTS</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            Our Road to IELTS program is a comprehensive preparation course designed to systematically improve your English language skills and exam techniques. Whether you're aiming for band 6 or band 8+, this program provides a structured learning path tailored to your needs.
          </p>

          <h3 className="text-xl font-bold text-gray-800 mb-4">Program Highlights</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {[
              'Full-length practice tests with detailed analysis',
              'Personalized study plans based on diagnostic assessment',
              'Expert IELTS instructors with proven track record',
              'All four modules: Listening, Reading, Writing, Speaking',
              'Extensive study materials and resources',
              'Regular progress tracking and feedback',
              'Small batch sizes for individual attention',
              'Flexible scheduling options',
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 bg-gray-50 rounded-lg px-4 py-3">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                <span className="text-gray-700 text-sm">{item}</span>
              </div>
            ))}
          </div>

          <div className="bg-blue-50 rounded-xl p-8 text-center">
            <h3 className="text-xl font-bold text-gray-800 mb-3">Start Your IELTS Journey</h3>
            <p className="text-gray-600 text-sm mb-5">Get a personalized assessment and study plan from our expert instructors.</p>
            <a href="#consultation" className="inline-flex items-center gap-2 bg-primary-light hover:bg-primary text-white font-semibold px-8 py-3 rounded-full transition-colors text-sm">
              Get Free Consultation
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
