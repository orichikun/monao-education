import { CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../../components/shared/PageHero";
import ReviewCard from "../../components/shared/ReviewCard";
import FAQAccordion from "../../components/shared/FAQAccordion";
import { japaneseCourses, courseIncludes } from "../../data/courses";
import { reviews } from "../../data/reviews";
import { japanFAQ } from "../../data/faq";
import jlc from "../../../public/jlc.jpg";

export default function JLCourse() {
  return (
    <div>
      <PageHero
        title="Japanese Language Course"
        subtitle="Language Program"
        description="Achieve Your Dreams by Enrolling in Our Japanese Language Course"
        breadcrumbs={[
          { name: "Language Program" },
          { name: "Japanese Language Course" },
        ]}
        image={jlc}
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Study Japanese at Monao International Education?
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Monao International Education is a long-term success, and our Japanese language
              course is taught by skilled instructors already skilled in Japan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {japaneseCourses.map((course) => (
              <div
                key={course.level}
                className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="bg-primary-light text-white px-6 py-4">
                  <p className="text-sm font-medium opacity-80">
                    {course.subtitle}
                  </p>
                  <h3 className="text-xl font-bold">{course.title}</h3>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {course.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {course.features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-gray-600"
                      >
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/japanese-language-course/${course.level.toLowerCase().replace("+", "")}`}
                    className="inline-flex items-center gap-2 text-primary-light hover:text-primary font-semibold text-sm transition-colors"
                  >
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-blue-50 rounded-2xl p-8 lg:p-12 mb-20">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              What's Included in the Courses
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {courseIncludes.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 bg-white rounded-lg px-5 py-3"
                >
                  <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                  <span className="text-gray-700 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-20">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Student Reviews
            </h3>
            <div className="flex gap-6 overflow-x-auto hide-scrollbar pb-4">
              {reviews.slice(0, 5).map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </div>

          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Frequently Asked Questions
            </h3>
            <FAQAccordion items={japanFAQ} />
          </div>
        </div>
      </section>
    </div>
  );
}
