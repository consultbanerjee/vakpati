export const GST = 0.18;
export type Plan = { id: string; name: string; for: string; monthly: number | null; users: string; storage: string; recommended?: boolean; features: string[] };
export const plans: Plan[] = [
  { id: "solo", name: "Solo", for: "One advocate starting out", monthly: 499, users: "1 user", storage: "5 GB",
    features: ["1 user", "Cases, diary and calendar", "Cause list and next-date sync", "Email and in-app alerts", "5 GB storage"] },
  { id: "chambers", name: "Chambers", for: "Small and medium firms", monthly: 1499, users: "Up to 5 users", storage: "25 GB", recommended: true,
    features: ["Up to 5 users", "Everything in Solo", "WhatsApp hearing alerts", "GST invoices, TDS and retainers", "Client portal", "Judgment search and Landmark tab", "25 GB storage"] },
  { id: "firm", name: "Firm", for: "Growing firms", monthly: 2999, users: "Up to 15 users", storage: "100 GB",
    features: ["Up to 15 users", "Everything in Chambers", "AI drafting desk and filing prep", "Time and billing, bank reconciliation", "Your logo, colours and letterhead", "100 GB storage"] },
  { id: "enterprise", name: "Enterprise", for: "More than 15 users", monthly: null, users: "15+ users", storage: "By agreement",
    features: ["White-label name and look", "Custom forms and workflows", "Priority WhatsApp support", "Team training"] },
];
export const yearly = (m: number) => m * 10;
export const inr = (n: number, dp = 0) => n.toLocaleString("en-IN", { minimumFractionDigits: dp, maximumFractionDigits: dp });
export const withGst = (n: number) => Math.round(n * (1 + GST) * 100) / 100;
export const gstOf = (n: number) => Math.round(n * GST * 100) / 100;
