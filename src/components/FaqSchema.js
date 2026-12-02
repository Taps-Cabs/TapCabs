import JsonLd from "@/components/JsonLd";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",

  mainEntity: [
    {
      "@type": "Question",
      name: "What services does Taps Cabs provide?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Taps Cabs provides taxi booking, one-way cab service, round-trip taxi, local car rental, airport transfers and outstation taxi services.",
      },
    },
    {
      "@type": "Question",
      name: "How can I book a taxi with Taps Cabs?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can book a taxi through www.tapscabs.com or call +91 72487 72488.",
      },
    },
    {
      "@type": "Question",
      name: "Does Taps Cabs provide taxi services in Delhi?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Contact Taps Cabs to enquire about taxi booking, local rides, outstation journeys and airport transfers in Delhi.",
      },
    },
    {
      "@type": "Question",
      name: "Can I book a Moradabad to Delhi taxi?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, contact Taps Cabs at +91 72487 72488 to enquire about Moradabad to Delhi taxi bookings.",
      },
    },
    {
      "@type": "Question",
      name: "Does Taps Cabs offer one-way taxi service?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Taps Cabs offers one-way taxi booking options. Contact the team to check route availability and pricing.",
      },
    },
    {
      "@type": "Question",
      name: "Can I book an outstation taxi with Taps Cabs?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Contact Taps Cabs for outstation taxi booking enquiries and long-distance travel.",
      },
    },
    {
      "@type": "Question",
      name: "Does Taps Cabs provide airport taxi services?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Contact Taps Cabs to enquire about airport transfers, pickup locations and vehicle availability.",
      },
    },
    {
      "@type": "Question",
      name: "How can I book an affordable round-trip taxi?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Share your pickup location, destination, travel date and return details with Taps Cabs to request a fare quotation.",
      },
    },
    {
      "@type": "Question",
      name: "Does Taps Cabs provide taxi booking in Mumbai, Pune and Bangalore?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Contact Taps Cabs to confirm taxi booking availability in Mumbai, Pune and Bangalore.",
      },
    },
    {
      "@type": "Question",
      name: "How can I contact Taps Cabs for taxi booking?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Call +91 72487 72488 or visit https://www.tapscabs.com/ for taxi booking enquiries.",
      },
    },
  ],
};

export default function FaqSchema() {
  return <JsonLd data={faqSchema} />;
}
