import { ArrowRight } from "lucide-react";
import monaoedu from "../../../public/Monao-Education.png";

export default function Hero() {
  return (
    <section className="relative bg-linear-to-br from-white via-blue-50 to-white overflow-hidden">
      <div className="absolute top-20 right-10 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-40" />
      <div className="absolute bottom-10 left-10 w-56 h-56 bg-blue-200 rounded-full blur-3xl opacity-30" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Start your journey to{" "}
              <span className="text-primary-light">study abroad</span>
            </h1>
            <p className="text-gray-600 text-lg mb-8 max-w-lg mx-auto lg:mx-0">
              Monao International Education is an education consultancy and language and
              immigration service provider.  we are
              available as language services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#consultation"
                className="inline-flex items-center justify-center gap-2 bg-primary-light hover:bg-primary text-white font-semibold px-8 py-3.5 rounded-full transition-colors text-sm"
              >
                Get Appointment
                <ArrowRight className="w-4 h-4" />
              </a>
              {/* <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 border-2 border-primary-light text-primary-light hover:bg-primary-light hover:text-white font-semibold px-8 py-3.5 rounded-full transition-colors text-sm"
              >
                Our Services
              </a> */}
            </div>
          </div>
          <div className="flex-1 relative">
            <img
              src={monaoedu}
              alt="Monao Education - Study Abroad"
              className="w-full max-w-lg mx-auto drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
