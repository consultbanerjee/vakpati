import { site } from "./site";
const strip = (s: string) => s.replace(/<[^>]+>/g, "");
export const faqLd = (path: string, items: { q: string; a: string }[]) => ({
  "@type": "FAQPage", "@id": `${site.url}${path}#faq`,
  mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: strip(i.a) } })),
});
export const eofficeLd = {
  "@type": "SoftwareApplication", "@id": `${site.url}/products/eoffice/#software`,
  name: "eOffice by Vakpati Labs", alternateName: "eOffice", applicationCategory: "BusinessApplication",
  applicationSubCategory: "Law practice management software", operatingSystem: site.playUrl ? "Web, Android" : "Web",
  url: `${site.url}/products/eoffice/`,
  description: "Law-office software for Indian advocates: cause list and hearing-date sync, case diary, drafting, judgment search, GST billing and a client portal. 7-day free trial.",
  publisher: { "@id": `${site.url}/#org` },
};
export const appLd = (slug: string, name: string, description: string) => ({
  "@type": "SoftwareApplication", "@id": `${site.url}/products/${slug}/#software`, name,
  applicationCategory: "BusinessApplication", applicationSubCategory: "Legal research and drafting software", operatingSystem: "Web",
  url: `${site.url}/products/${slug}/`, description, publisher: { "@id": `${site.url}/#org` }, isPartOf: { "@id": `${site.url}/products/eoffice/#software` },
});
