export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.wadiallawami.om/#organization",
        "name": "Wadi Al Lawami International LLC",
        "legalName": "Wadi Al Lawami International LLC",
        "url": "https://www.wadiallawami.om",
        "logo": "https://www.wadiallawami.om/images/hero_oman_garden.webp",
        "image": "https://www.wadiallawami.om/images/about_heritage_nursery.webp",
        "description":
          "Premier botanical nursery, mature specimen palm supplier, soil manufacturer, and commercial horticultural provider in the Sultanate of Oman since 1987.",
        "foundingDate": "1987",
        "founders": [
          {
            "@type": "Person",
            "name": "Tanaji Awalekar",
            "jobTitle": "Founder Member",
          },
        ],
        "contactPoint": [
          {
            "@type": "ContactPoint",
            "telephone": "+968-2442-2817",
            "contactType": "customer service",
            "areaServed": "OM",
            "availableLanguage": ["English", "Arabic"],
          },
          {
            "@type": "ContactPoint",
            "telephone": "+968-9925-9467",
            "contactType": "sales",
            "areaServed": "OM",
            "availableLanguage": ["English", "Arabic"],
          },
          {
            "@type": "ContactPoint",
            "telephone": "+968-9268-2894",
            "contactType": "project support",
            "areaServed": "OM",
            "availableLanguage": ["English", "Arabic"],
          },
        ],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Al Wadi Al Lawami",
          "addressLocality": "Seeb",
          "addressRegion": "Muscat Governorate",
          "postalCode": "121",
          "postOfficeBoxNumber": "1357",
          "addressCountry": "OM",
        },
      },
      {
        "@type": "GardenStore",
        "@id": "https://www.wadiallawami.om/#seeb-store",
        "name": "Wadi Al Lawami - Seeb Retail Garden Center & Nursery",
        "url": "https://www.wadiallawami.om/contact",
        "parentOrganization": {
          "@id": "https://www.wadiallawami.om/#organization",
        },
        "telephone": "+968-2442-2817",
        "priceRange": "$$",
        "image": "https://www.wadiallawami.om/images/contact_location.webp",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Al Wadi Al Lawami",
          "addressLocality": "Seeb",
          "addressRegion": "Muscat",
          "postalCode": "121",
          "addressCountry": "OM",
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "23.6703",
          "longitude": "58.1891",
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
              "Saturday",
              "Sunday",
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
            ],
            "opens": "08:00",
            "closes": "18:00",
          },
        ],
      },
      {
        "@type": "WholesaleStore",
        "@id": "https://www.wadiallawami.om/#seeb-farm",
        "name": "Wadi Al Lawami - Seeb Production Nursery & Wholesale Depot",
        "url": "https://www.wadiallawami.om/wholesale",
        "parentOrganization": {
          "@id": "https://www.wadiallawami.om/#organization",
        },
        "telephone": "+968-9268-2894",
        "priceRange": "$$",
        "image": "https://www.wadiallawami.om/images/about_heritage_nursery.webp",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Agricultural Production Sector, Al Wadi Al Lawami",
          "addressLocality": "Seeb",
          "addressRegion": "Muscat",
          "addressCountry": "OM",
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
              "Saturday",
              "Sunday",
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
            ],
            "opens": "07:30",
            "closes": "17:30",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://www.wadiallawami.om/#website",
        "url": "https://www.wadiallawami.om",
        "name": "Wadi Al Lawami",
        "description":
          "Acclimatized plants, specimen palms, and garden supply in the Sultanate of Oman.",
        "publisher": {
          "@id": "https://www.wadiallawami.om/#organization",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
