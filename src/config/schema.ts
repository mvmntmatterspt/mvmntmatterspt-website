const SITE_URL = "https://mvmntmatterspt.com";
const GOOGLE_BUSINESS_URL = "https://maps.app.goo.gl/KQ2sDiLnsonn3Y3h9";

export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "@id": `${SITE_URL}/#business`,

  name: "MVMNT Matters Physical Therapy",
  alternateName: "MVMNT MATTERS PT",
  url: SITE_URL,

  description:
    "Mobile physical therapy serving Highlands Ranch, Littleton, Greenwood Village, Parker, and surrounding South Denver communities in Colorado.",

  knowsAbout: [
    "Physical Therapy",
    "Mobile Physical Therapy",
    "Physiotherapy",
    "Sports Rehabilitation",
    "Golf Physical Therapy",
    "Golf Movement Assessment",
    "Tennis Assessment",
    "Tennis Physical Therapy",
    "Telehealth Physical Therapy",
  ],

  areaServed: [
    {
      "@type": "Place",
      name: "Highlands Ranch, Colorado",
    },
    {
      "@type": "City",
      name: "Littleton, Colorado",
    },
    {
      "@type": "City",
      name: "Greenwood Village, Colorado",
    },
    {
      "@type": "City",
      name: "Parker, Colorado",
    },
    {
      "@type": "Place",
      name: "South Denver, Colorado",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Physical Therapy Services",
    url: `${SITE_URL}/services/`,
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Physical Therapy Evaluation",
          serviceType: "Physical Therapy",
          provider: {
            "@id": `${SITE_URL}/#business`,
          },
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Golf Assessment",
          serviceType: "Golf Physical Therapy Assessment",
          provider: {
            "@id": `${SITE_URL}/#business`,
          },
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Tennis Assessment",
          serviceType: "Tennis Physical Therapy Assessment",
          provider: {
            "@id": `${SITE_URL}/#business`,
          },
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Virtual Follow-Up Visit",
          description: "Virtual follow-up physical therapy visit.",
          serviceType: "Telehealth Physical Therapy",
          provider: {
            "@id": `${SITE_URL}/#business`,
          },
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Follow-Up Visit",
          description: "In-person follow-up physical therapy visit.",
          serviceType: "Telehealth Physical Therapy",
          provider: {
            "@id": `${SITE_URL}/#business`,
          },
        },
      },
    ],
  },
  logo: `${SITE_URL}/images/mvmnt-matterspt-logo.svg`,
  sameAs: [GOOGLE_BUSINESS_URL],
  telephone: "1-720-375-3613",
  email: "elie@mvmntmatterspt.com",
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,

  name: "MVMNT Matters Physical Therapy",
  alternateName: "MVMNT Matters",
  url: SITE_URL,
  inLanguage: "en-US",

  publisher: {
    "@id": `${SITE_URL}/#business`,
  },
};
