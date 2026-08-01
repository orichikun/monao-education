import PageHero from '../components/shared/PageHero'

export default function BusinessProfile() {
  return (
    <div>
      <PageHero
        title="Business Profile"
        subtitle="About Us"
        breadcrumbs={[{ name: 'About Us', path: '/about-us' }, { name: 'Business Profile' }]}
      />
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Monao International Education Business Profile</h2>
          <div className="space-y-6 text-gray-600 leading-relaxed">
            <p>
              Monao International Education is a leading overseas education consultancy organization based in Bangladesh. Established with a vision to bridge the gap between Bangladeshi students and global education opportunities, we have grown to become one of the most trusted names in the education consultancy industry.
            </p>
            <h3 className="text-xl font-semibold text-gray-800 mt-8">Our Mission</h3>
            <p>
              To empower Bangladeshi students with world-class education opportunities and comprehensive support services that enable them to achieve their academic and career aspirations globally.
            </p>
            <h3 className="text-xl font-semibold text-gray-800 mt-8">Our Vision</h3>
            <p>
              To be the most trusted and comprehensive education consultancy in Bangladesh, recognized for our integrity, professionalism, and commitment to student success.
            </p>
            <h3 className="text-xl font-semibold text-gray-800 mt-8">Key Highlights</h3>
            <ul className="list-disc list-inside space-y-2">
              <li>Official university and program partners in Japan</li>
              <li>Japanese Language Courses (N5, N4, N5+N4)</li>
              
              <li>End-to-end visa processing and immigration services</li>
              <li> office: Narayanganj, Dhaka </li>
              <li>4.8 rating on Google with 231+ reviews</li>
              <li> successful students placed in Japan School</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
