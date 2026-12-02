export const taxiServiceSchema = {
  "@context": "https://schema.org",
  "@type": "TaxiService",
  "@id": "https://www.tapscabs.com/#taxi-service",

  name: "Taps Cabs",
  url: "https://www.tapscabs.com/",
  telephone: "+917248772488",
  email: "help@tapscabs.com",

  description:
    "Taps Cabs provides 24/7 taxi booking, cab rental, one-way taxi, round-trip, airport transfers and outstation cab services.",

  address: {
    "@type": "PostalAddress",
    streetAddress: "10, Shiva Compound, Delhi-UP Border",
    addressLocality: "Ghaziabad",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },

  areaServed: [
    {
      "@type": "City",
      name: "Delhi",
    },
    {
      "@type": "City",
      name: "Moradabad",
    },
    {
      "@type": "City",
      name: "Mumbai",
    },
    {
      "@type": "City",
      name: "Pune",
    },
    {
      "@type": "City",
      name: "Bangalore",
    },
  ],

  availableChannel: {
    "@type": "ServiceChannel",
    serviceUrl: "https://www.tapscabs.com/",
    servicePhone: {
      "@type": "ContactPoint",
      telephone: "+917248772488",
      contactType: "customer service",
      availableLanguage: ["English", "Hindi"],
    },
  },

  serviceType: [
    "Taxi Service",
    "Cab Booking",
    "One Way Taxi",
    "Round Trip Taxi",
    "Airport Taxi",
    "Outstation Cab Service",
    "Car Rental with Driver",
  ],
};


// GEO + AI SEO Schema

export const geoSeoSchema = {
  "@context": "https://schema.org",
  "@type": "TaxiService",
  "@id": "https://www.tapscabs.com/#business",

  name: "Taps Cabs",
  url: "https://www.tapscabs.com/",
  telephone: "+917248772488",

  description:
    "Taps Cabs provides taxi booking and cab rental services, including one-way taxi, round-trip cabs, local travel, airport transfers and outstation taxi services.",

  priceRange: "Affordable taxi fares",

  areaServed: [
    {
      "@type": "City",
      name: "Delhi",
    },
    {
      "@type": "City",
      name: "Moradabad",
    },
    {
      "@type": "City",
      name: "Mumbai",
    },
    {
      "@type": "City",
      name: "Pune",
    },
    {
      "@type": "City",
      name: "Bangalore",
    },
  ],

  availableChannel: {
    "@type": "ServiceChannel",
    serviceUrl: "https://www.tapscabs.com/",
    servicePhone: {
      "@type": "ContactPoint",
      telephone: "+917248772488",
      contactType: "booking",
    },
  },

  knowsAbout: [
    "Taxi Booking",
    "Cab Booking in India",
    "Delhi Taxi Service",
    "Moradabad Taxi Service",
    "Mumbai Taxi Service",
    "Pune Taxi Service",
    "Bangalore Taxi Service",
    "One Way Taxi",
    "Outstation Cab Service",
    "Airport Taxi Service",
    "Round Trip Taxi",
  ],
};
