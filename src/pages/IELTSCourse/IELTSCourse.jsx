import { CheckCircle, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHero from '../../components/shared/PageHero'
import { ieltsCourses } from '../../data/courses'

export default function IELTSCourse() {
  return (
    <div>
      <PageHero
        title="IELTS Course"
        subtitle="Language Program"
        description="Comprehensive IELTS preparation with expert instructors and proven strategies."
        breadcrumbs={[{ name: 'Language Program' }, { name: 'IELTS Course' }]}
        image="https://meijieducation.com/wp-content/uploads/2023/12/IELTS.png"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our IELTS Programs</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Choose the IELTS preparation program that fits your schedule and goals. All courses are taught by experienced IELTS instructors with a track record of helping students achieve their target band scores.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {ieltsCourses.map((course) => (
              <div key={course.id} className="bg-white rounded-xl shadow-md border border-gray-100 p-8 hover:shadow-xl transition-all duration-300">
                <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center mb-5">
                  <span className="text-2xl">📝</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{course.title}</h3>
                <p className="text-gray-600 text-sm mb-5 leading-relaxed">{course.description}</p>
                <ul className="space-y-2 mb-6">
                  {course.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/ielts-course/${course.id}`}
                  className="inline-flex items-center gap-2 text-primary-light hover:text-primary font-semibold text-sm transition-colors"
                >
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-blue-50 rounded-2xl p-8 lg:p-12 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Achieve Your Target IELTS Score?</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Meiji Education is also an IDP official IELTS exam venue with a registration point. Prepare and take your IELTS exam all in one place.
            </p>
            <a
              href="#consultation"
              className="inline-flex items-center gap-2 bg-primary-light hover:bg-primary text-white font-semibold px-8 py-3.5 rounded-full transition-colors text-sm"
            >
              Enroll Now
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
