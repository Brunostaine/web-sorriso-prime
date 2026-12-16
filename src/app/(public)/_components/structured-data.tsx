import { SITE } from "@/config/site";

// Dados para buscadores. De propósito sem telefone e sem CRO, para não parecer registro real.
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Brasília",
      addressRegion: "DF",
      addressCountry: "BR",
    },
    openingHours: ["Mo-Fr 08:00-19:00", "Sa 08:00-12:00"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
