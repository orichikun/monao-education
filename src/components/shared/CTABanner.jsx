import { useState, useEffect } from "react";
import { X, Phone } from "lucide-react";

export default function CTABanner() {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!dismissed) setShow(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, [dismissed]);

  useEffect(() => {
    const handler = () => {
      if (window.scrollY > 300 && !dismissed) setShow(true);
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, [dismissed]);

  if (!show) return null;

  return (
    <div
      id="consultation"
      className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-0 sm:bottom-4 sm:left-4 sm:right-auto sm:max-w-sm animate-slide-up"
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-5 relative">
        <button
          onClick={() => {
            setShow(false);
            setDismissed(true);
          }}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
        >
          <X className="w-5 h-5" />
        </button>
        <h3 className="text-lg font-bold text-gray-800 mb-2">
          Get Free Consultation
        </h3>
        <p className="text-gray-600 text-sm mb-4">
          Talk to our experts about your study abroad plans. Free 30-minute
          appointment.
        </p>
        <div className="flex gap-3">
          <a
            href="tel:+88017-2741-8182"
            className="flex-1 flex items-center justify-center gap-2 bg-primary-light hover:bg-primary text-white font-semibold py-3 rounded-full text-sm transition-colors"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
          <a
            href="https://wa.me/1727418182"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-full text-sm transition-colors"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
