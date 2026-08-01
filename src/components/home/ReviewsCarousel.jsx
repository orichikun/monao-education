import { useRef } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { reviews, googleReviewInfo } from '../../data/reviews'
import ReviewCard from '../shared/ReviewCard'

export default function ReviewsCarousel() {
  const scrollRef = useRef(null)

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 350, behavior: 'smooth' })
    }
  }

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-10 gap-6">
          <div className="flex items-center gap-4">
            <img
              src={googleReviewInfo.placeImage}
              alt="Meiji Education"
              className="w-16 h-16 rounded-full object-cover"
            />
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Real Reviews from Real Students</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-2xl font-bold text-gray-800">{googleReviewInfo.rating}</span>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm text-gray-500">Based on {googleReviewInfo.totalReviews} reviews</span>
              </div>
              <p className="text-xs text-gray-400">powered by Google</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => scroll(-1)}
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-primary-light hover:text-white hover:border-primary-light transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll(1)}
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-primary-light hover:text-white hover:border-primary-light transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto hide-scrollbar pb-4 snap-x snap-mandatory"
        >
          {reviews.map((review) => (
            <div key={review.id} className="snap-start">
              <ReviewCard review={review} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
