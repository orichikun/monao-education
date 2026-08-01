import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { countries } from "../../data/countries";
import logo from "../../../public/footerLogo.png";

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link to="/" className="flex items-center gap-3 mb-4">
              <img
                src={logo}
                alt="Monao Edu"
                className="w-12 h-12 object-contain"
              />
              <div>
                <span className="text-lg font-bold block leading-tight">
                  Monao International Education
                </span>
                <span className="text-xs text-gray-400">
                  Your Gateway to Global Education
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              An education consultancy and language & immigration service
              provider for Bangladeshi students — offering Japanese language
              coaching, and end-to-end study-abroad support.
            </p>
            <div className="flex gap-3">
              {[
                {
                  svg: "M24 12c0-6.627-5.373-12-12-12S0 5.373 0 12c0 5.99 4.388 10.954 10.125 11.854V15.47H7.078V12h3.047V9.356c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874V12h3.328l-.532 3.47h-2.796v8.385C19.612 22.954 24 17.99 24 12",
                  href: "https://www.facebook.com/share/1AgpatQkXa/?mibextid=wwXIfr",
                  label: "Facebook",
                },
                {
                  svg: "M12 2.163c3.204 0 3.584.012 4.85.07 1.17.054 1.97.24 2.43.403a4.088 4.088 0 011.47.957c.453.453.737.894.957 1.47.163.46.35 1.26.403 2.43.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.054 1.17-.24 1.97-.403 2.43a4.088 4.088 0 01-.957 1.47 4.088 4.088 0 01-1.47.957c-.46.163-1.26.35-2.43.403-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.054-1.97-.24-2.43-.403a4.088 4.088 0 01-1.47-.957 4.088 4.088 0 01-.957-1.47c-.163-.46-.35-1.26-.403-2.43C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.054-1.17.24-1.97.403-2.43A4.088 4.088 0 013.593 3.25a4.088 4.088 0 011.47-.957c.46-.163 1.26-.35 2.43-.403C8.759 1.84 9.139 1.828 12 1.828V2.163zM12 0C8.741 0 8.333.014 7.053.072 5.775.13 4.902.333 4.14.63a5.872 5.872 0 00-2.126 1.384A5.872 5.872 0 00.63 4.14C.333 4.902.13 5.775.072 7.053.014 8.333 0 8.741 0 12s.014 3.668.072 4.948c.058 1.277.261 2.15.558 2.913a5.885 5.885 0 001.384 2.126 5.868 5.868 0 002.126 1.384c.763.297 1.636.5 2.913.558C8.333 23.986 8.741 24 12 24s3.668-.014 4.948-.072c1.277-.058 2.15-.261 2.913-.558a5.885 5.885 0 002.126-1.384 5.868 5.868 0 001.384-2.126c.297-.763.5-1.636.558-2.913.058-1.28.072-1.688.072-4.948s-.014-3.668-.072-4.948c-.058-1.277-.261-2.15-.558-2.913a5.885 5.885 0 00-1.384-2.126A5.868 5.868 0 0019.86.63c-.763-.297-1.636-.5-2.913-.558C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
                  href: "#",
                  label: "Instagram",
                },
                {
                  svg: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
                  href: "#",
                  label: "LinkedIn",
                },
                {
                  svg: "M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
                  href: "#",
                  label: "YouTube",
                },
              ].map(({ svg, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-light transition-colors"
                  aria-label={label}
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d={svg} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: "Home", path: "/" },
                {
                  name: "Japanese Language Course",
                  path: "/japanese-language-course",
                },
                // { name: 'IELTS Course', path: '/ielts-course' },
                // { name: 'IELTS Mock Test', path: '/ielts-mock-test' },
                { name: "Services", path: "/services" },
                { name: "Blog", path: "/blog" },
                { name: "About Us", path: "/about-us" },
                { name: "Business Profile", path: "/business-profile" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Study Abroad</h4>
            <ul className="space-y-2">
              {countries.map((country) => (
                <li key={country.id}>
                  <Link
                    to={country.slug}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {country.flag} Study in {country.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-4">
              <a
                href="mailto:info@meijieducation.com"
                className="flex items-start gap-3 text-gray-400 hover:text-white text-sm transition-colors"
              >
                <Mail className="w-4 h-4 mt-0.5 shrink-0" />
                edwardsaint2017@gmail.com
              </a>
              <div className="flex items-start gap-3 text-gray-400 text-sm">
                <Phone className="w-4 h-4 mt-0.5 shrink-0" />
                <div>
                  <a
                    href="tel:+8801930350350"
                    className="block hover:text-white transition-colors"
                  >
                    +8180-3169-2030
                  </a>
                  {/* <a href="tel:+8801933322522" className="block hover:text-white transition-colors">+880 1933 322522</a> */}
                </div>
              </div>
              <div className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-white mb-1">
                    Main Office — Dhaka
                  </p>
                  <p>
                    Hazera Market (2nd Floor) Nayapur Bazar, Sadipur Union
                    Sonargaon, Narayanganj-1440, Dhaka
                  </p>
                </div>
              </div>
              {/* <div className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-white mb-1">Cumilla Office</p>
                  <p>
                    Racecourse (East end of flyover, opposite Nisa Tower, 4th
                    floor above Bank Asia), Cumilla 3500
                  </p>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">
            Copyright &copy; {new Date().getFullYear()}{" "}
            <Link to="/" className="hover:text-white transition-colors">
              Monao International Education
            </Link>
            . All rights reserved.
          </p>
          <p className="text-gray-500 text-xs">
            🎓 270+ University Partners Worldwide
          </p>
        </div>
      </div>
    </footer>
  );
}
