import { CheckCircle } from "lucide-react";
import PageHero from "../../components/shared/PageHero";
import { courseIncludes } from "../../data/courses";

export default function N4() {
  return (
    <div>
      <PageHero
        title="Japanese Language N4 Course"
        subtitle="Language Program — Japanese Language"
        description="Advance your Japanese skills with our intermediate-level N4 course."
        breadcrumbs={[
          { name: "Language Program" },
          {
            name: "Japanese Language Course",
            path: "/japanese-language-course",
          },
          { name: "N4" },
        ]}
      />
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Japanese Language Course N4 Level
          </h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            We offer an intermediate-level course focusing on N4 proficiency.
            This proficiency level serves to students with a foundational
            understanding of the Japanese language, aiming to refine their
            language skills and deepen their comprehension. The course covers
            more complex grammar structures, expanded vocabulary, and enhanced
            reading, writing, listening, and speaking skills.
          </p>

          <h3 className="text-xl font-bold text-gray-800 mb-4">
            What You'll Learn
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {[
              "Intermediate grammar patterns",
              "Advanced Kanji (300+ characters)",
              "Expanded vocabulary (1,500+ words)",
              "Reading comprehension passages",
              "Writing essays and compositions",
              "Advanced listening skills",
              "Fluent conversation practice",
              "JLPT N4 exam preparation",
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 bg-gray-50 rounded-lg px-4 py-3"
              >
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                <span className="text-gray-700 text-sm">{item}</span>
              </div>
            ))}
          </div>

          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Course Includes
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
            {courseIncludes.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-2 text-sm text-gray-600"
              >
                <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                {item}
              </div>
            ))}
          </div>

          <div className="bg-blue-50 rounded-xl p-8 text-center">
            <h3 className="text-xl font-bold text-gray-800 mb-3">
              Take Your Japanese to the Next Level
            </h3>
            <p className="text-gray-600 text-sm mb-5">
              Build on your N5 foundation and achieve intermediate proficiency.
            </p>
            <a
              href="https://wa.me/1727418182"
              className="inline-flex items-center gap-2 bg-primary-light hover:bg-primary text-white font-semibold px-8 py-3 rounded-full transition-colors text-sm"
            >
              Get Free Consultation
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
