import { site } from "./site";
const strip = (s: string) => s.replace(/<[^>]+>/g, "");
export const faqLd = (path: string, items: { q: string; a: string }[]) => ({
  "@type": "FAQPage", "@id": `${site.url}${path}#faq`,
  mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: strip(i.a) } })),
});
export const vakpatiLd = {
  "@type": "SoftwareApplication", "@id": `${site.url}/vakpati/#software`,
  name: "Vakpati", applicationCategory: "BusinessApplication",
  applicationSubCategory: "Law practice management software", operatingSystem: site.playUrl ? "Web, Android" : "Web",
  url: `${site.url}/vakpati/`,
  description: "The complete virtual law office for Indian advocates: case diary and next-date sync, judgments, Medha AI research, drafting, calendar, tasks, appointments, email, payments, accounts, documents, translation, client portal and Sampark chat.",
  publisher: { "@id": `${site.url}/#org` },
};
