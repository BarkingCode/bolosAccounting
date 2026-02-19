/**
 * JSON-LD structured data for Bolos Accounting.
 * Includes LocalBusiness (AccountingService) schema for rich search results.
 */
export default function StructuredData() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "@id": "https://bolosaccounting.com/#business",
    name: "Bolos Accounting",
    url: "https://bolosaccounting.com",
    telephone: "+1-416-654-0794",
    faxNumber: "+1-416-654-4783",
    email: "info@bolosaccounting.com",
    foundingDate: "2007",
    description:
      "Bolos Accounting provides expert bookkeeping, personal (T1) and corporate (T2) tax returns, WSIB, GST and payroll services for small and medium businesses in Ontario and Alberta since 2007.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "13U – 951 Wilson Ave",
      addressLocality: "Toronto",
      addressRegion: "ON",
      postalCode: "M3K 2A7",
      addressCountry: "CA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 43.7281238,
      longitude: -79.4778505,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "17:00",
      },
    ],
    areaServed: [
      {
        "@type": "State",
        name: "Ontario",
        containedInPlace: {
          "@type": "Country",
          name: "Canada",
        },
      },
      {
        "@type": "State",
        name: "Alberta",
        containedInPlace: {
          "@type": "Country",
          name: "Canada",
        },
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Accounting Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Bookkeeping",
            description:
              "Expert bookkeeping services for small and medium-sized businesses across Ontario and Alberta.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Personal Tax Returns (T1)",
            description:
              "T1 tax returns for individuals, self-employed persons, commissioned salespersons, sole proprietors, and business partnerships.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Corporate Tax Returns (T2)",
            description:
              "T2 corporate tax returns for small and medium-sized businesses, family businesses, and professionals.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "WSIB",
            description:
              "WSIB employer and self-employed registration, and quarterly premium calculations.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "GST & Payroll",
            description:
              "End-to-end GST and payroll management including calculation, preparation, form filing, and payment processing.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Notice of Objection",
            description:
              "Filing official notices of objection for GST, personal tax, and business tax matters.",
          },
        },
      ],
    },
    sameAs: ["https://bolosaccounting.com"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
    />
  );
}
