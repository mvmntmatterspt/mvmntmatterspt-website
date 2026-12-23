const SITE_URL = "https://mvmntmatterspt.com";
const GOOGLE_BUSINESS_URL = "https://maps.app.goo.gl/KQ2sDiLnsonn3Y3h9";
const INSTAGRAM_BUSINESS_URL = "https://www.instagram.com/mvmntmatterspt/";

export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "@id": `${SITE_URL}/#business`,

  name: "MVMNT Matters Physical Therapy",
  alternateName: "MVMNT MATTERS PT",
  url: SITE_URL,
  founder: {
    "@id": "https://mvmntmatterspt.com/about#person",
  },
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
      "@type": "City",
      name: "Centennial, Colorado",
    },
    {
      "@type": "City",
      name: "Castle Pines, Colorado",
    },
    {
      "@type": "City",
      name: "Lone Tree, Colorado",
    },
    {
      "@type": "Place",
      name: "South Denver, Colorado",
    },
    {
      "@type": "Place",
      name: "Sterling Ranch, Colorado",
    },
    {
      "@type": "Place",
      name: "Ken Caryl, Colorado",
    },
    {
      "@type": "Place",
      name: "Columbine, Colorado",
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
  sameAs: [GOOGLE_BUSINESS_URL, INSTAGRAM_BUSINESS_URL],
  telephone: "1-720-375-3613",
  email: "elie@mvmntmatterspt.com",
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,

  name: "MVMNT Matters Physical Therapy",
  alternateName: "MVMNT MATTERS PT",
  url: SITE_URL,
  inLanguage: "en-US",

  publisher: {
    "@id": `${SITE_URL}/#business`,
  },
};

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://mvmntmatterspt.com/about/#person",
  name: "Elie Sabins",
  jobTitle: "Physical Therapist",
  url: "https://mvmntmatterspt.com/about/",

  worksFor: {
    "@id": "https://mvmntmatterspt.com/#business",
  },

  sameAs: [
    "https://www.mytpi.com/experts/760843",
    "https://aptaapps.apta.org/APTAPTDirectory/DirectoryDetails.aspx?ID=0x010000008f486af5fad98ec7afb0ce6265a24cd315ceaf84b779bdedb13db27ccd0bc2756c503e04050ca518b3377bf7d1dfb8d65c938836e1a9cad6667cb67751cf5e6f51d7d62054a0cb925619df0832d6bff0",
  ],

  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      name: "TPI Certification",
      credentialCategory: "Professional Certification",
      recognizedBy: {
        "@type": "Organization",
        name: "Titleist Performance Institute",
      },
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "Board-Certified Clinical Specialist in Orthopaedic Physical Therapy",
      alternateName: "Orthopaedic Clinical Specialist (OCS)",
      credentialCategory: "Board Certification",
      recognizedBy: {
        "@type": "Organization",
        name: "American Board of Physical Therapy Specialties",
        alternateName: "ABPTS",
        url: "https://specialization.apta.org/",
      },
    },
  ],
};
