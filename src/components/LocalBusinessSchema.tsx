const businessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",

  "@id": "https://www.mahafire.com/#business",

  name: "Maha Fire & Safety Solutions",

  description:
    "Fire protection, fire safety installation, maintenance, consultancy and industrial safety solutions.",

  url: "https://www.mahafire.com",

  email: "maharashtrafire101@gmail.com",

  telephone: "+91-9922410372",

  foundingDate: "2009",

  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Plot No. C-112, Near More Chowk, MIDC Waluj",
    addressLocality: "Chhatrapati Sambhajinagar",
    addressRegion: "Maharashtra",
    postalCode: "431136",
    addressCountry: "IN",
  },

  areaServed: [
    {
      "@type": "City",
      name: "Chhatrapati Sambhajinagar",
    },
    {
      "@type": "AdministrativeArea",
      name: "Maharashtra",
    },
  ],
};

export default function LocalBusinessSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(businessSchema).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  );
}