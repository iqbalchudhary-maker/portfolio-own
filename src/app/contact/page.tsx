// app/contact/page.tsx
export default function ContactPage() {
  return (
    <section className="py-25 bg-gray-50">
      <div className="container mx-auto px-4 max-w-2xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
          Get In Touch
        </h2>

        <div className="space-y-4 flex flex-col items-center">
          {/* WhatsApp */}
          <a
            href="https://wa.me/923010637955"
            target="_blank"
            rel="noopener noreferrer"
            className="w-3/5 bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition-colors text-center"
          >
            WhatsApp
          </a>

          {/* Email */}
          <a
            href="mailto:iqbalchudhary@gmail.com"
            className="w-3/5 bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition-colors text-center"
          >
            Email
          </a>

          {/* Address */}
          <a
            href="https://maps.google.com/?q=Faisalabad"
            target="_blank"
            rel="noopener noreferrer"
            className="w-3/5 bg-gray-700 text-white py-3 rounded-lg hover:bg-gray-800 transition-colors text-center"
          >
           Address: PAIB Bhowwana
          </a>
        </div>
      </div>
    </section>
  );
}
