import { CheckCircle, ArrowRight } from 'lucide-react'
import PageHero from '../../components/shared/PageHero'
import StepCard from '../../components/shared/StepCard'
import FAQAccordion from '../../components/shared/FAQAccordion'
import ReviewCard from '../../components/shared/ReviewCard'
import { reviews } from '../../data/reviews'

const processSteps = [
  {
    title: 'Language Course',
    items: [
      'Learn Japanese language (N4/N5) or take IELTS',
      'We offer comprehensive language courses',
      'IDP official exam venue at Meiji Education',
    ],
  },
  {
    title: 'Choose a School/University',
    items: [
      'We help you select the right institution',
      'Application forms and information assistance',
      'Admission essentials confirmation',
    ],
  },
  {
    title: 'Student File Processing',
    items: [
      'Complete document preparation',
      'Submission to preferred schools',
      'Application fee processing',
    ],
  },
  {
    title: 'University Interview',
    items: [
      'Expert interview preparation',
      'Mock interview sessions',
      'Higher success rate coaching',
    ],
  },
  {
    title: 'Embassy Interview',
    items: [
      'Tips and insights from experts',
      'Mock embassy interview sessions',
      'Document review and preparation',
    ],
  },
  {
    title: 'Obtain Student Visa',
    items: [
      'Final visa application support',
      'Visa documentation guidance',
      'Post-visa pre-departure briefing',
    ],
  },
]

export default function StudyAbroadTemplate({ country }) {
  const breadcrumbs = [
    { name: 'Study Abroad' },
    { name: `Study in ${country.name}` },
  ]

  return (
    <div>
      <PageHero
        title={`Study In ${country.name} From Bangladesh`}
        subtitle="Study Abroad"
        description={country.description}
        breadcrumbs={breadcrumbs}
        image={country.heroImage || country.image}
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Why Study Section */}
          <div className="flex flex-col lg:flex-row items-center gap-12 mb-20">
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Why Should You Study</h2>
              <h2 className="text-3xl font-bold text-primary-light mb-6">in {country.name}?</h2>
              <ul className="space-y-3">
                {country.whyStudy.map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                    <span className="text-gray-600">{point}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#consultation"
                className="inline-flex items-center gap-2 bg-primary-light hover:bg-primary text-white font-semibold px-8 py-3.5 rounded-full transition-colors text-sm mt-8"
              >
                Get Free Consultation
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            {country.image && (
              <div className="flex-1">
                <img src={country.image} alt={`Study in ${country.name}`} className="w-full max-w-md mx-auto rounded-2xl" />
              </div>
            )}
          </div>

          {/* Requirements */}
          {country.requirements && (
            <div className="mb-20">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">How to Study in {country.name}</h2>
              <div className="max-w-3xl mx-auto space-y-4">
                {country.requirements.map((req, i) => (
                  <div key={i} className="flex items-start gap-4 bg-gray-50 rounded-xl px-6 py-4">
                    <span className="w-8 h-8 bg-primary-light text-white rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                      {i + 1}
                    </span>
                    <p className="text-gray-700">{req}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Universities */}
          {country.universities && country.universities.length > 0 && (
            <div className="mb-20">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Partner Universities</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {country.universities.map((uni, i) => (
                  <div key={i} className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow">
                    <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
                      <span className="text-2xl">🎓</span>
                    </div>
                    <h3 className="font-bold text-gray-800 mb-2">{uni.name}</h3>
                    <p className="text-gray-500 text-sm">{uni.address}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Process */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">Our Process at</h2>
            <h2 className="text-3xl font-bold text-primary-light mb-10 text-center">Monao International Education</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {processSteps.map((step, i) => (
                <StepCard key={i} number={i + 1} title={step.title} items={step.items} />
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="mb-20">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Student Reviews</h2>
            <div className="flex gap-6 overflow-x-auto hide-scrollbar pb-4">
              {reviews.slice(0, 5).map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-linear-to-br from-primary-dark to-primary rounded-2xl p-8 lg:p-12 text-center text-white">
            <h2 className="text-2xl lg:text-3xl font-bold mb-4">
              Envisioning Advanced Studies in {country.name}?
            </h2>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Don't hesitate. Fill in your information and click the "Get Free Consultation" and you will get 30 minutes of free appointments. Our expert team will contact you and try to solve all the questions on your mind.
            </p>
            <a
              href="https://wa.me/1727418182"
              className="inline-flex items-center gap-2 bg-white text-primary-dark hover:bg-gray-100 font-semibold px-8 py-3.5 rounded-full transition-colors text-sm"
            >
              Get Free Consultation
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
