import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const programs = [
  // {
  //   title: 'IELTS Preparation',
  //   description: 'Comprehensive training for the IELTS exam with our experienced IELTS Instructor.',
  //   image: 'https://meijieducation.com/wp-content/uploads/2023/12/IELTS.png',
  //   link: '/ielts-course',
  //   color: 'from-orange-50 to-white',
  //   borderColor: 'border-orange-200',
  // },
  {
    title: "Japanese N5 & N4",
    description:
      "Step into the world of Japanese with our beginner & intermediate courses.",
    image:
      "https://meijieducation.com/wp-content/uploads/2023/12/Japanese-language-course-n5-and-n4.png",
    link: "/japanese-language-course",
    color: "from-red-50 to-white",
    borderColor: "border-red-200",
  },
];

export default function LanguagePrograms() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Our Language Program
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Join over 1000+ successful learners who have mastered languages with
            us. Whether it's acing N4/N5 or mastering Japanese, we're here to
            help you succeed.
          </p>
        </div>
        <div className=" content-center">
          {programs.map((program, index) => (
            <Link
              key={index}
              to={program.link}
              className={`group bg-linear-to-br ${program.color} rounded-2xl p-8 border ${program.borderColor} hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center`}
            >
              <img
                src={program.image}
                alt={program.title}
                className="w-40 h-40 object-contain mb-6 group-hover:scale-105 transition-transform"
              />
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {program.title}
              </h3>
              <p className="text-gray-600 text-sm mb-5">
                {program.description}
              </p>
              <span className="inline-flex items-center gap-2 text-primary-light font-semibold text-sm group-hover:gap-3 transition-all">
                Enroll Now <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
