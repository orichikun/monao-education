export default function StepCard({ number, title, description, items }) {
  return (
    <div className="relative bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow">
      <div className="absolute -top-4 -left-2 w-10 h-10 bg-primary-light text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
        {number}
      </div>
      <h3 className="text-lg font-semibold text-gray-800 mt-2 mb-3">{title}</h3>
      {description && <p className="text-gray-600 text-sm mb-3">{description}</p>}
      {items && (
        <ul className="space-y-1">
          {items.map((item, i) => (
            <li key={i} className="text-gray-600 text-sm flex items-start gap-2">
              <span className="text-primary-light mt-1 shrink-0">&#8226;</span>
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
