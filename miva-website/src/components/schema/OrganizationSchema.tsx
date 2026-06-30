import { siteContact } from "@/lib/site";

export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "MIVA",
    description: "Desenvolvedor independente especializado em sistemas de gestão e sites profissionais.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://miva.com.br",
    logo: `${process.env.NEXT_PUBLIC_SITE_URL || "https://miva.com.br"}/favicon.svg`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pariquera-Açu",
      addressRegion: "SP",
      addressCountry: "BR",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteContact.phone,
      contactType: "customer service",
      availableLanguage: "Portuguese",
    },
    sameAs: [],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "MIVA",
    description: "Desenvolvimento de software sob medida: sistemas de gestão e sites profissionais.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://miva.com.br",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pariquera-Açu",
      addressRegion: "SP",
      addressCountry: "BR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -24.715,
      longitude: -47.881,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
