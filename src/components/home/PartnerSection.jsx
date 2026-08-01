import { ArrowRight } from "lucide-react";
import partner from "../../../public/partner.jpg";

const universities = [
  "Tokyo International University",
  "Ritsumeikan Asia Pacific University",
  "Musashino University",
  "Kyoto University of Advanced Science",
  "University of Tsukuba",
  "Soka University",
  "Kyungsung University",
  "Pukyong National University",
];

export default function PartnerSection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1">
            <img
              src={partner}
              alt="Official Student Program Partner"
              className="w-full max-w-md mx-auto"
            />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              Official Student
            </h2>
            <h2 className="text-3xl lg:text-4xl font-bold text-primary-light mb-6">
              Program Partner
            </h2>
            <p className="text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0">
              We have around 270+ official student program partners for our
              students. After doing the Japanese Language N4/N5, we are
              also doing the visa process.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
              {universities.map((uni) => (
                <div
                  key={uni}
                  className="bg-blue-50 rounded-lg px-4 py-3 text-center"
                >
                  <p className="text-xs font-medium text-gray-700">{uni}</p>
                </div>
              ))}
            </div>
            <a
              href="https://wa.me/1727418182"
              className="inline-flex items-center gap-2 bg-primary-light hover:bg-primary text-white font-semibold px-8 py-3.5 rounded-full transition-colors text-sm"
            >
              Get Free Consultation
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
