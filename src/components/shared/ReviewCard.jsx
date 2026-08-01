import { Star } from 'lucide-react'

export default function ReviewCard({ review }) {
  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 min-w-[320px] max-w-90 shrink-0">
      <div className="flex items-center gap-3 mb-3">
        <img
          src={review.image}
          alt={review.name}
          className="w-10 h-10 rounded-full object-cover"
          onError={(e) => { e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="%23e2e8f0"/><text x="20" y="26" text-anchor="middle" fill="%2364748b" font-size="16">' + review.name[0] + '</text></svg>' }}
        />
        <div>
          <p className="font-semibold text-gray-800 text-sm">{review.name}</p>
          <p className="text-xs text-gray-500">{review.time}</p>
        </div>
      </div>
      <div className="flex gap-0.5 mb-3">
        {[...Array(review.rating)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
        ))}
      </div>
      <p className="text-gray-600 text-sm leading-relaxed line-clamp-4">{review.text}</p>
    </div>
  )
}
