export const site = {
  name: "Vakpati Labs",
  url: "https://vakpatilabs.com",
  email: "info@vakpatilabs.com",
  locality: "New Town, Kolkata", region: "West Bengal", country: "India", countryCode: "IN",
  // Fill when available. Empty string = not rendered anywhere (UI and JSON-LD).
  legalName: "", cin: "", gstin: "", street: "", postalCode: "", phone: "", whatsapp: "+91 84200 69731",
  grievanceOfficerName: "",
  loginUrl: "https://app.vakpatilabs.com/app/",
  playUrl: "",
  statsAsOf: "December 2026",
  legalUpdated: "2026-12-08",
  legalUpdatedText: "8 December 2026",
};
export const addressLine = [site.street, "New Town, Kolkata", "West Bengal", site.postalCode, "India"].filter(Boolean).join(", ");
