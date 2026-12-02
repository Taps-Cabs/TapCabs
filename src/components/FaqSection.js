
const faqs = [
  {
    question: "What services does Taps Cabs provide?",
    answer:
      "Taps Cabs provides taxi booking, one-way cab service, round-trip taxi, local car rental, airport transfers and outstation taxi services.",
  },
  {
    question: "How can I book a taxi with Taps Cabs?",
    answer:
      "You can book a taxi through www.tapscabs.com or call +91 72487 72488.",
  },
  {
    question: "Does Taps Cabs provide taxi services in Delhi?",
    answer:
      "Contact Taps Cabs to enquire about taxi booking, local rides, outstation journeys and airport transfers in Delhi.",
  },
  {
    question: "Can I book a Moradabad to Delhi taxi?",
    answer:
      "Yes, contact Taps Cabs at +91 72487 72488 to enquire about Moradabad to Delhi taxi bookings.",
  },
  {
    question: "Does Taps Cabs offer one-way taxi service?",
    answer:
      "Taps Cabs offers one-way taxi booking options. Contact the team to check route availability and pricing.",
  },
  {
    question: "Can I book an outstation taxi with Taps Cabs?",
    answer:
      "Contact Taps Cabs for outstation taxi booking enquiries and long-distance travel.",
  },
  {
    question: "Does Taps Cabs provide airport taxi services?",
    answer:
      "Contact Taps Cabs to enquire about airport transfers, pickup locations and vehicle availability.",
  },
  {
    question: "How can I book an affordable round-trip taxi?",
    answer:
      "Share your pickup location, destination, travel date and return details with Taps Cabs to request a fare quotation.",
  },
  {
    question:
      "Does Taps Cabs provide taxi booking in Mumbai, Pune and Bangalore?",
    answer:
      "Contact Taps Cabs to confirm taxi booking availability in Mumbai, Pune and Bangalore.",
  },
  {
    question: "How can I contact Taps Cabs for taxi booking?",
    answer:
      "Call +91 72487 72488 or visit https://www.tapscabs.com/ for taxi booking enquiries.",
  },
];

export default function FaqSection() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section
      id="faqs"
      className="py-16 md:py-24 px-4 sm:px-6 bg-gray-50"
    >
      {/* FAQ Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      <div className="max-w-[1000px] mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-12">
          <span className="inline-block text-sm font-semibold tracking-wider uppercase text-[#2f1889] bg-[#2f1889]/10 px-4 py-2 rounded-full mb-4">
            Frequently Asked Questions
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Got Questions?{" "}
            <span className="text-[#2f1889]">
              We've Got Answers!
            </span>
          </h2>

          <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto">
            Find answers to common questions about Taps Cabs,
            taxi bookings, outstation journeys and our services.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="group bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden transition-all duration-300 open:border-[#2f1889]/30 open:shadow-md"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 md:p-6">
                <span className="flex items-center gap-4">
                  <span className="hidden sm:flex shrink-0 w-9 h-9 items-center justify-center rounded-lg bg-[#2f1889]/10 text-[#2f1889] font-semibold text-sm">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="font-semibold text-gray-800 text-sm sm:text-base md:text-lg group-open:text-[#2f1889] transition-colors">
                    {faq.question}
                  </span>
                </span>

                <span className="shrink-0 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-[#2f1889] transition-all duration-300 group-open:rotate-45 group-open:bg-[#2f1889] group-open:text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>

              <div className="px-5 md:px-6 pb-5 md:pb-6 sm:pl-[76px]">
                <div className="border-t border-gray-100 pt-4">
                  <p className="text-gray-600 text-sm md:text-base leading-7">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </details>
          ))}
        </div>

        {/* Bottom Contact CTA */}
        <div className="mt-10 bg-[#2f1889] rounded-2xl p-7 md:p-10 text-center">
          <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
            Still Have Questions?
          </h3>

          <p className="text-white/80 mb-6 text-sm md:text-base">
            Our team is available 24/7 to help you with your taxi booking needs.
          </p>

          <a
            href="tel:+917248772488"
            className="inline-flex items-center justify-center gap-2 bg-white text-[#2f1889] font-semibold px-7 py-3 rounded-lg hover:bg-gray-100 transition-colors"
          >
            Call Us: +91 72487 72488
          </a>
        </div>

      </div>
    </section>
  );
}
