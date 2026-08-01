import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown, Phone } from 'lucide-react'
import { navigation } from '../../data/navigation'
import logo from "../../../public/logo.png"

function Dropdown({ item, close }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-primary-light transition-colors py-2"
      >
        {item.name}
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute left-0 top-full mt-1 bg-white rounded-lg shadow-xl border border-gray-100 min-w-55 py-2 z-50 animate-fade-in">
          {item.children.map((child) =>
            child.children ? (
              <div key={child.name} className="px-4 py-1">
                <Link
                  to={child.path}
                  onClick={close}
                  className="block px-3 py-2 text-sm font-semibold text-gray-800 hover:bg-blue-50 hover:text-primary-light rounded-md transition-colors"
                >
                  {child.name}
                </Link>
                <div className="ml-3">
                  {child.children.map((sub) => (
                    <Link
                      key={sub.name}
                      to={sub.path}
                      onClick={close}
                      className="block px-3 py-1.5 text-sm text-gray-600 hover:bg-blue-50 hover:text-primary-light rounded-md transition-colors"
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={child.name}
                to={child.path}
                onClick={close}
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-primary-light transition-colors"
              >
                {child.name}
              </Link>
            )
          )}
        </div>
      )}
    </div>
  )
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location])

  return (
    <header className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? 'shadow-lg' : 'shadow-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <img
              src={logo}
              alt="Meiji Education"
              className="w-12 h-12 lg:w-20 lg:h-20 object-contain"
            />
            <div className="hidden sm:block">
              <span className="text-lg font-bold text-primary-dark block leading-tight"></span>
              <span className="text-[10px] text-gray-500 leading-tight"></span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {navigation.map((item) =>
              item.children ? (
                <Dropdown key={item.name} item={item} close={() => {}} />
              ) : (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`text-sm font-medium transition-colors py-2 ${
                    location.pathname === item.path
                      ? 'text-primary-light'
                      : 'text-gray-700 hover:text-primary-light'
                  }`}
                >
                  {item.name}
                </Link>
              )
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            {/* <a href="tel:+8801930350350" className="flex items-center gap-2 text-sm text-gray-600">
              <Phone className="w-4 h-4" />
              <span></span>
            </a> */}
            <a
              href="monaoeducation@outlook.com"
              className="bg-primary-light hover:bg-primary text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
            >
              Get Free Consultation
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-gray-700"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            {navigation.map((item) =>
              item.children ? (
                <MobileDropdown key={item.name} item={item} close={() => setMobileOpen(false)} />
              ) : (
                <Link
                  key={item.name}
                  to={item.path}
                  className="block px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-lg font-medium"
                >
                  {item.name}
                </Link>
              )
            )}
            <div className="pt-4 border-t border-gray-100">
              <a
                href="tel:+8801930350350"
                className="flex items-center gap-2 px-4 py-2 text-gray-600"
              >
                <Phone className="w-4 h-4" />
                +880 1930 350350
              </a>
              <a
                href="#consultation"
                className="block mx-4 mt-3 bg-primary-light text-white text-center font-semibold py-3 rounded-full"
              >
                Get Free Consultation
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

function MobileDropdown({ item, close }) {
  const [open, setOpen] = useState(false)

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-lg font-medium"
      >
        {item.name}
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="ml-4 space-y-1">
          {item.children.map((child) =>
            child.children ? (
              <div key={child.name}>
                <Link
                  to={child.path}
                  onClick={close}
                  className="block px-4 py-2 text-sm font-semibold text-gray-800"
                >
                  {child.name}
                </Link>
                <div className="ml-4 space-y-1">
                  {child.children.map((sub) => (
                    <Link
                      key={sub.name}
                      to={sub.path}
                      onClick={close}
                      className="block px-4 py-1.5 text-sm text-gray-600 hover:text-primary-light"
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={child.name}
                to={child.path}
                onClick={close}
                className="block px-4 py-2 text-sm text-gray-600 hover:text-primary-light"
              >
                {child.name}
              </Link>
            )
          )}
        </div>
      )}
    </div>
  )
}
