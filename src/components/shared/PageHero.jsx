import { Link } from 'react-router-dom'

export default function PageHero({ title, subtitle, description, breadcrumbs = [], image }) {
  return (
    <section className="relative bg-linear-to-br from-primary-dark via-primary to-blue-600 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-6">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-2">
                <span>/</span>
                {crumb.path ? (
                  <Link to={crumb.path} className="hover:text-white transition-colors">{crumb.name}</Link>
                ) : (
                  <span className="text-white">{crumb.name}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <div className="flex flex-col lg:flex-row items-center gap-10">
          <div className="flex-1">
            {subtitle && <p className="text-blue-200 font-medium mb-2">{subtitle}</p>}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif leading-tight mb-4">{title}</h1>
            {description && <p className="text-blue-100 text-lg max-w-xl">{description}</p>}
          </div>
          {image && (
            <div className="shrink-0">
              <img src={image} alt={title} className="max-h-64 lg:max-h-80 object-contain drop-shadow-2xl" />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
