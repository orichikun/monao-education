import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, FileText, Globe, GraduationCap, Plane, Users } from 'lucide-react'
import PageHero from '../components/shared/PageHero'

const services = [
  {
    icon: BookOpen,
    title: 'Japanese Language Courses',
    description: 'Comprehensive N5, N4, and N5+N4 Japanese language courses taught by skilled instructors.',
    link: '/japanese-language-course',
  },
  // {
  //   icon: Globe,
  //   title: 'IELTS Preparation',
  //   description: 'Expert IELTS training with Road to IELTS, Day-Long Sessions, and Crash Courses.',
  //   link: '/ielts-course',
  // },
  // {
  //   icon: FileText,
  //   title: 'IELTS Mock Test',
  //   description: 'Simulate the real IELTS exam experience with our official mock tests.',
  //   link: '/ielts-mock-test',
  // },
  {
    icon: GraduationCap,
    title: 'Study Abroad Consultation',
    description: 'Free career counseling and guidance for studying in Japan, Australia, Canada, UK, USA, and more.',
    link: '/about-us',
  },
  {
    icon: Plane,
    title: 'Visa Processing',
    description: 'Complete visa assistance including documentation, embassy interview preparation, and follow-up.',
    link: '/about-us',
  },
  {
    icon: Users,
    title: 'Immigration Services',
    description: 'Comprehensive immigration support for students pursuing education abroad.',
    link: '/about-us',
  },
]

export default function Services() {
  return (
    <div>
      <PageHero
        title="Our Services"
        subtitle="What We Offer"
        description="Comprehensive education and immigration services for Bangladeshi students."
        breadcrumbs={[{ name: 'Services' }]}
      />
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <Link
                  key={index}
                  to={service.link}
                  className="group bg-white rounded-xl shadow-md border border-gray-100 p-8 hover:shadow-xl hover:border-primary-light transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary-light group-hover:text-white transition-colors">
                    <Icon className="w-7 h-7 text-primary-light group-hover:text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                  <p className="text-gray-600 text-sm mb-5 leading-relaxed">{service.description}</p>
                  <span className="inline-flex items-center gap-2 text-primary-light font-semibold text-sm group-hover:gap-3 transition-all">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
