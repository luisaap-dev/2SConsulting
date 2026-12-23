import { SITE, contact } from "@/lib/content";

/**
 * Datos estructurados schema.org: la organización y sus dos sedes en Huesca.
 * Apuntan a la web oficial (SITE) porque describen a la empresa real.
 * Escapado de "<" para evitar que un dato rompa el <script> (recomendación oficial de Next.js).
 */
const organizationId = `${SITE}/#organization`;

const sedes = [
  {
    id: "binefar",
    name: "2S Consulting · Binéfar",
    streetAddress: "C/ Huesca, 2, 1ºA",
    postalCode: "22500",
    addressLocality: "Binéfar",
  },
  {
    id: "walqa",
    name: "2S Consulting · Parque Tecnológico Walqa",
    streetAddress: "Ed. Servicios Generales, Ctra. N-330a, km 566",
    postalCode: "22197",
    addressLocality: "Cuarte",
  },
];

const data = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: "2S Consulting",
      slogan: "Creactive Thinking",
      description:
        "Consultoría de innovación estratégica, transformación digital y marketing creativo 360º para empresas.",
      url: SITE,
      logo: `${SITE}/layouts/2sconsulting/2sconsulting/img/logo-negro.png`,
      foundingDate: "2005",
      email: contact.email,
      telephone: contact.phone.replace(/\s/g, ""),
      areaServed: ["Huesca", "Zaragoza", "Lleida"].map((name) => ({ "@type": "City", name })),
      sameAs: [contact.social.linkedin, contact.social.facebook, contact.social.twitter],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: contact.phone.replace(/\s/g, ""),
        email: contact.email,
        availableLanguage: "es",
      },
      location: sedes.map((s) => ({ "@id": `${SITE}/#sede-${s.id}` })),
    },
    ...sedes.map((s) => ({
      "@type": "ProfessionalService",
      "@id": `${SITE}/#sede-${s.id}`,
      name: s.name,
      parentOrganization: { "@id": organizationId },
      url: SITE,
      telephone: contact.phone.replace(/\s/g, ""),
      email: contact.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: s.streetAddress,
        postalCode: s.postalCode,
        addressLocality: s.addressLocality,
        addressRegion: "Huesca",
        addressCountry: "ES",
      },
    })),
  ],
};

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
