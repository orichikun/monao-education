import { BookOpen, Home, Smile } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import a1 from "../../public/about1.jpeg";
import a2 from "../../public/about2.jpeg";

export default function AboutUs() {
  return (
    <div>
      <PageHero
        title="About Us"
        subtitle="Overseas Study & Immigration Experts in Bangladesh"
        breadcrumbs={[{ name: "About Us" }]}
      />
      <div className="w-full text-gray-700">
        {/* ================= SECTION 1 ================= */}
        <section className="bg-[#faf8f5] py-16 md:py-24 px-6 md:px-12 lg:px-24">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column: Image Stack */}
            <div className="relative flex justify-center items-center">
              {/* Background Decorative Grid Dots */}
              <div className="absolute -top-6 -left-4 w-32 h-32 opacity-30 bg-[radial-gradient(#caa16c_2px,transparent_2px)] bg-size-[12px_12px]" />

              {/* Main Rounded Image Frame */}
              <div className="relative z-10 w-full max-w-90 sm:max-w-100 h-100 sm:h-112.5 rounded-[2.5rem] overflow-hidden shadow-lg">
                <img
                  src={a1}
                  alt="Graduate Girl"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Top Right Floating Badge */}
              <div className="absolute -top-4 right-2 sm:right-6 z-20 bg-white/95 backdrop-blur-sm p-3 px-4 rounded-xl shadow-xl flex items-center gap-3 max-w-52.5">
                <div className=" bg-red-600 text-red-500 p-2 rounded-lg shrink-0">
                  {/* <BookOpen size={18} /> */}
                </div>
                {/* <div>
                  <h4 className="text-xs font-bold text-gray-900 leading-tight">
                    Accomendation
                  </h4>
                  <p className="text-[10px] text-gray-500 leading-snug mt-0.5">
                    Graduate will help you with accomendation
                  </p>
                </div> */}
              </div>

              {/* Bottom Left Floating Badge */}
              {/* <div className="absolute bottom-6 -left-2 sm:left-4 z-20 bg-white/95 backdrop-blur-sm p-3 px-4 rounded-xl shadow-xl flex items-center gap-3 max-w-52.5">
                <div className="bg-purple-100 text-purple-600 p-2 rounded-full shrink-0">
                  <Smile size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-900 leading-tight">
                    Career Counselling
                  </h4>
                  <p className="text-[10px] text-gray-500 leading-snug mt-0.5">
                    we help you every aspect about career
                  </p>
                </div>
              </div> */}
            </div>

            {/* Right Column: Content */}
            <div className="flex flex-col items-start space-y-4 max-w-lg">
              <h2 className=" text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#0f223d] leading-tight tracking-tight">
                Naoko Underwood
                <span className="block mt-1  text-2xl sm:text-3xl font-normal text-[#a6aaaf]">
                  Co-founder MONAO international education center
                </span>
              </h2>

              <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-2">
                “We are committed to building a strong bridge between Japan and
                international students. Through trusted guidance and dedicated
                support, we aim to help every student begin their journey with
                confidence and succeed in Japan.”
              </p>

              <div className="pt-4">
                <button className="bg-[#4caf50] hover:bg-[#43a047] text-white font-medium text-sm px-6 py-2.5 rounded-md transition-colors duration-200 shadow-sm">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 2 ================= */}
        <section className="bg-[#f3f4fd] py-16 md:py-24 px-6 md:px-12 lg:px-24">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column: Content (Appears top on Mobile, left on Desktop) */}
            <div className="flex flex-col items-start space-y-4 max-w-lg order-2 md:order-1">
              <div className="mb-2">
                <Home className="w-8 h-8 text-black fill-black" />
              </div>

              <h2 className=" text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#0f223d] leading-tight tracking-tight">
                Hossain Mosharaf
                <span className="block mt-1  text-2xl sm:text-3xl font-normal text-[#a6aaaf]">
                  Founder, MONAO International education center
                </span>
              </h2>

              <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-2">
                “Education has the power to transform lives and create opportunities beyond borders. At MONAO International, our mission is to guide every student with honesty, professionalism, and personal care, helping them achieve their academic and career dreams in Japan.”
              </p>

              <div className="pt-4">
                <button className="bg-[#4caf50] hover:bg-[#43a047] text-white font-medium text-sm px-6 py-2.5 rounded-md transition-colors duration-200 shadow-sm">
                  Get Started
                </button>
              </div>
            </div>

            {/* Right Column: Image Stack (Appears bottom on Mobile, right on Desktop) */}
            <div className="relative flex justify-center items-center order-1 md:order-2">
              {/* Background Decorative Grid Dots */}
              <div className="absolute -top-6 -left-4 w-32 h-32 opacity-30 bg-[radial-gradient(#caa16c_2px,transparent_2px)] bg-size-[12px_12px]" />

              {/* Main Rounded Image Frame */}
              <div className="relative z-10 w-full max-w-90 sm:max-w-100 h-100 sm:h-112.5 rounded-[2.5rem] overflow-hidden shadow-lg">
                <img
                  src={a2}
                  alt="founder"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Top Right Floating Badge */}
              {/* <div className="absolute -top-4 right-2 sm:right-6 z-20 bg-white/95 backdrop-blur-sm p-3 px-4 rounded-xl shadow-xl flex items-center gap-3 max-w-52.5">
                <div className="bg-red-100 text-red-500 p-2 rounded-lg shrink-0">
                  <BookOpen size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-900 leading-tight">
                    Accomendation
                  </h4>
                  <p className="text-[10px] text-gray-500 leading-snug mt-0.5">
                    Graduate will help you with accomendation
                  </p>
                </div>
              </div> */}

              {/* Bottom Left Floating Badge */}
              {/* <div className="absolute bottom-6 -left-2 sm:left-4 z-20 bg-white/95 backdrop-blur-sm p-3 px-4 rounded-xl shadow-xl flex items-center gap-3 max-w-52.5">
                <div className="bg-purple-100 text-purple-600 p-2 rounded-full shrink-0">
                  <Smile size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-900 leading-tight">
                    Visa Help ?
                  </h4>
                  <p className="text-[10px] text-gray-500 leading-snug mt-0.5">
                    Sit and relex. We will help you get visa
                  </p>
                </div>
              </div> */}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
