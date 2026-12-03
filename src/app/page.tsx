import LandingPage from "@/components/site-components";
import { site } from "@/data/site";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "FoodEstablishment",
  name: site.businessName,
  description: site.description,
  servesCuisine: ["Pakistani", "Dessert"],
  priceRange: `${site.prices.classic}–${site.prices.premium}`,
  telephone: site.whatsappDisplay,
  sameAs: Object.values(site.social),
  areaServed: site.deliveryAreas,
  address: {
    "@type": "PostalAddress",
    addressCountry: "PK",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <LandingPage />
    </>
  );
}
