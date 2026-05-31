import { siteConfig, testimonials, tourPackages } from "@/lib/site-data";

export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: siteConfig.legalName,
    url: siteConfig.url,
    image: `${siteConfig.url}/assets/lombok-hero.png`,
    description: siteConfig.description,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Raya Senggigi No. 88",
      addressLocality: "Batu Layar",
      addressRegion: "Lombok Barat",
      postalCode: "83355",
      addressCountry: "ID",
    },
    areaServed: ["Lombok", "Gili Islands", "Indonesia"],
    priceRange: "$$",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "3800",
    },
    review: testimonials.slice(0, 3).map((testimonial) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: testimonial.name,
      },
      reviewRating: {
        "@type": "Rating",
        ratingValue: testimonial.rating,
      },
      reviewBody: testimonial.review,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Lombok tour packages",
      itemListElement: tourPackages.map((tour) => ({
        "@type": "Offer",
        name: tour.title,
        description: tour.highlights.join(", "),
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
