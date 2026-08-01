import { Calendar, CheckCircle, Clock, Users } from "lucide-react";
import PageHero from "../components/shared/PageHero";

const features = [
  {
    icon: CheckCircle,
    title: "Real Exam Simulation",
    description:
      "Experience the actual IELTS exam format with our authentic mock tests.",
  },
  {
    icon: Clock,
    title: "Timed Practice",
    description:
      "Practice under real exam time constraints to build your speed and accuracy.",
  },
  {
    icon: Users,
    title: "Expert Evaluation",
    description:
      "Get your test evaluated by experienced IELTS instructors with detailed feedback.",
  },
  {
    icon: Calendar,
    title: "Regular Sessions",
    description:
      "Mock tests are held regularly to keep your preparation on track.",
  },
];

export default function IELTSMockTest() {
  return (
    <div>
      <PageHero
        title="N5/N4 Mock Test"
        subtitle="Services"
        description="Simulate the real IELTS exam experience with our official mock tests."
        breadcrumbs={[
          { name: "Services", path: "/services" },
          { name: "IELTS Mock Test" },
        ]}
      />
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Prepare with Our IELTS Mock Tests
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Our IELTS mock tests replicate the real exam conditions, helping
              you identify your strengths and areas for improvement. Get
              detailed feedback from our expert instructors and track your
              progress towards your target band score.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-50 rounded-xl p-8 border border-gray-100"
                >
                  <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-5">
                    <Icon className="w-7 h-7 text-primary-light" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-12">
            <a
              href="#consultation"
              className="inline-flex items-center gap-2 bg-primary-light hover:bg-primary text-white font-semibold px-8 py-3.5 rounded-full transition-colors text-sm"
            >
              Book Your Mock Test
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
