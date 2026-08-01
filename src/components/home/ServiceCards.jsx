import { ArrowRight } from 'lucide-react'


const services = [
  {
    title: 'From Career Counselling',
    subtitle: 'To University Admissions',
    description: 'Having the right guidance can make all the difference in getting you to your ultimate goal — from career counselling to university admissions!',
    image: '../../../public/S1.jpg',
    ctaText: 'Get Started',
  },
  {
    title: 'From Visa Consultancy',
    subtitle: 'To Accommodation',
    description: 'Monao International Education also offers everything from visa assistance to lodging. Our team of experts can provide you with all the help you need to obtain a visa.',
    image: '../../../public/S2.png',
    ctaText: 'Get Started',
  },
]

export default function ServiceCards() {
  return (
    <section id="services" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-linear-to-br from-gray-50 to-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="flex flex-col sm:flex-row items-center gap-6 p-8">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-48 h-48 object-contain shrink-0"
                />
                <div className="text-center sm:text-left">
                  <h3 className="text-xl font-bold text-gray-800">{service.title}</h3>
                  <p className="text-primary-light font-semibold mb-3">{service.subtitle}</p>
                  <p className="text-gray-600 text-sm mb-5 leading-relaxed">{service.description}</p>
                  <a
                    href="https://wa.me/1727418182"
                    className="inline-flex items-center gap-2 text-primary-light hover:text-primary font-semibold text-sm transition-colors"
                  >
                    {service.ctaText}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
