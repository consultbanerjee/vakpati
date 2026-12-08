export const products = [
  { slug: "eoffice", name: "eOffice", status: "live", tagline: "The whole law office, in one screen.", menuLine: "The law-office system", icon: "folder",
    line: "Cause list, case diary, drafting, billing and a client portal, under your firm's own name." },
  { slug: "vakpati", name: "Vakpati", status: "liveIn", tagline: "Legal AI that reads Indian judgments.", menuLine: "Legal AI for Indian law", icon: "chat",
    line: "Ask in plain language; see the paragraph, the citation and whether it has been overruled." },
  { slug: "judgment-search", name: "Judgment Search", status: "liveIn", tagline: "Find the judgment, not the noise.", menuLine: "3 lakh+ Indian judgments", icon: "search",
    line: "Full-text and meaning-based search across 3 lakh+ Indian judgments." },
  { slug: "sampark", name: "Sampark", status: "soon", tagline: "Private chat for advocates and their clients.", menuLine: "Private chat for firms and clients", icon: "users",
    line: "A one-to-one chat app built for professional confidentiality." },
] as const;
export const statusLabel: Record<string, string> = { live: "Live", liveIn: "Live in eOffice", soon: "Coming soon", roadmap: "Roadmap" };
