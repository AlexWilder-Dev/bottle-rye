import Navigation from "@/components/Navigation";
import Preloader from "@/components/Preloader";
import ProgressBar from "@/components/ProgressBar";
import { Deck, DeckProvider } from "@/components/deck/Deck";
import SlideAbout from "@/components/slides/SlideAbout";
import SlideEvents from "@/components/slides/SlideEvents";
import SlideHome from "@/components/slides/SlideHome";
import SlideMenus from "@/components/slides/SlideMenus";
import SlideNewsletter from "@/components/slides/SlideNewsletter";
import SlideResidency from "@/components/slides/SlideResidency";
import SlideVisit from "@/components/slides/SlideVisit";
import { openingHoursSpecification } from "@/lib/hours";
import { site } from "@/lib/site";

/** Structured data, so search engines and maps can show hours, address and menu. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BarOrPub",
  "@id": `${site.url}/#bar`,
  name: site.name,
  description: site.description,
  url: `${site.url}/`,
  image: `${site.url}/opengraph-image.jpg`,
  logo: `${site.url}/logo.svg`,
  email: site.email,
  sameAs: [site.instagram.url],
  servesCuisine: "Small plates",
  priceRange: "££",
  acceptsReservations: true,
  hasMenu: `${site.url}/#menus`,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.street}, ${site.address.area}`,
    addressLocality: site.address.city,
    postalCode: site.address.postcode,
    addressCountry: site.address.country,
  },
  openingHoursSpecification: openingHoursSpecification(),
};

export default function Home() {
  return (
    <DeckProvider>
      <Preloader />
      <Navigation />
      <Deck>
        <SlideHome />
        <SlideAbout />
        <SlideResidency />
        <SlideMenus />
        <SlideEvents />
        <SlideVisit />
        <SlideNewsletter />
      </Deck>
      <ProgressBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </DeckProvider>
  );
}
