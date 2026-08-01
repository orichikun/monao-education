import { MapPin, Phone, Mail, Clock } from "lucide-react";
import PageHero from "../components/shared/PageHero";

export default function DhakaOffice() {
  return (
    <div>
      <PageHero
        title="Dhaka Office"
        subtitle="Our Branches"
        description="Visit our main office in Dhaka for in-person consultation."
        breadcrumbs={[{ name: "Our Branches" }, { name: "Dhaka Office" }]}
      />
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Main Office — Sonargaon,Narayanganj,Dhaka
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-primary-light" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">
                      Address
                    </h3>
                    <p className="text-gray-600">
                      Hazera Market (2nd Floor) Nayapur Bazar, Sadipur Union
                      Sonargaon, Narayanganj-1440 Dhaka, Bangladesh
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-primary-light" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">Phone</h3>
                    <a
                      href="tel:+8801727418182"
                      className="text-gray-600 hover:text-primary-light block"
                    >
                      +880 17 2741 8182
                    </a>
                    {/* <a
                      href="tel:+8801933322522"
                      className="text-gray-600 hover:text-primary-light block"
                    >
                      +880 1933 322522
                    </a> */}
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-primary-light" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">Email</h3>
                    <a
                      href="mailto:info@meijieducation.com"
                      className="text-gray-600 hover:text-primary-light"
                    >
                      monaoeducation@outlook.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-primary-light" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">
                      Office Hours
                    </h3>
                    <p className="text-gray-600">
                      Saturday — Thursday: 9:00 AM — 6:00 PM
                    </p>
                    <p className="text-gray-600">Friday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-100 rounded-2xl overflow-hidden min-h-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.7812230161258!2d90.56922679678958!3d23.719505500000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b51c958e5a5f%3A0x8f757147067702b2!2sHazera%20Super%20Market!5e0!3m2!1sen!2sus!4v1785004115997!5m2!1sen!2sus"
                width="600"
                height="450"
                style="border:0;"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="strict-origin-when-cross-origin"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                allowFullScreen
                loading="lazy"
                title="Dhaka Office Location"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
