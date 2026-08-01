import PageHero from '../components/shared/PageHero'

const blogPosts = [
  {
    title: 'Complete Guide to Studying in Japan from Bangladesh',
    excerpt: 'Everything you need to know about pursuing higher education in Japan, from language requirements to visa processing.',
    date: 'January 15, 2024',
    category: 'Study Abroad',
    image: 'https://meijieducation.com/wp-content/uploads/2023/04/Untitled-design-12.png',
  },
  {
    title: 'IELTS Preparation Tips: How to Score Band 7+',
    excerpt: 'Expert tips and strategies to help you achieve your target IELTS band score on your first attempt.',
    date: 'December 20, 2023',
    category: 'IELTS',
    image: 'https://meijieducation.com/wp-content/uploads/2023/12/IELTS.png',
  },
  {
    title: 'Why Learn Japanese? Top Benefits for Career Growth',
    excerpt: 'Discover how learning Japanese can open doors to exciting career opportunities in Japan and beyond.',
    date: 'November 10, 2023',
    category: 'Japanese Language',
    image: 'https://meijieducation.com/wp-content/uploads/2023/12/Japanese-language-course-n5-and-n4.png',
  },
]

export default function Blog() {
  return (
    <div>
      <PageHero
        title="Blog"
        subtitle="Latest Insights"
        description="Stay updated with the latest news and tips about studying abroad."
        breadcrumbs={[{ name: 'Blog' }]}
      />
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article key={index} className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow group">
                <div className="overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="bg-blue-50 text-primary-light text-xs font-semibold px-3 py-1 rounded-full">{post.category}</span>
                    <span className="text-gray-400 text-xs">{post.date}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-primary-light transition-colors">{post.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{post.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="text-center mt-12">
            <p className="text-gray-500 text-sm">More blog posts coming soon. Stay tuned!</p>
          </div>
        </div>
      </section>
    </div>
  )
}
