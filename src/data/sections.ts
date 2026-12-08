// One product: Vakpati. Each section has an Indian name and a plain function name.
export type Section = { id: string; name: string; fn: string; icon: string; tagline: string; short: string; points: string[] };

export const spotlight: Section[] = [
  {
    id: "medha", name: "Medha", fn: "AI Research", icon: "chat",
    tagline: "Your research associate, available day and night.",
    short: "Ask a legal question in plain language and get an answer from Indian judgments and statutes, with citations you can open and check.",
    points: [
      "Research memos with the relevant paragraphs highlighted.",
      "Points of law, a list of dates, arguments for your side, and what the other side is likely to argue.",
      "Whether a judgment you rely on has been overruled.",
      "A mock hearing that tests your case from both sides before you go to court.",
    ],
  },
  {
    id: "sampark", name: "Sampark", fn: "Chat", icon: "chat",
    tagline: "Simple chat, the way it used to be.",
    short: "One-to-one chat and file sharing between your office, your team and your clients.",
    points: [
      "One-to-one chat and file sharing between your office, your team and your clients.",
      "No ads, no broadcasts, no clutter.",
      "Clients ask \"What is my next date?\" or \"Send me the order\" and get the answer at once. Anything else comes to you.",
    ],
  },
];

export const sections: Section[] = [
  {
    id: "case-diary", name: "Dainandini", fn: "Case Diary", icon: "book",
    tagline: "Your court diary, kept for you.",
    short: "Cause lists checked every night, next dates recorded automatically.",
    points: [
      "Every matter in one record, with parties, court, stage, team and documents.",
      "Cause lists are checked every night and the next date is recorded automatically, with alerts to you and your client.",
      "A step-by-step case diary, plus file movement within your team.",
    ],
  },
  {
    id: "judgments", name: "Nirnay", fn: "Judgments", icon: "search",
    tagline: "Every judgment you need, found in seconds.",
    short: "Supreme Court and High Court judgments, searched by words or meaning.",
    points: [
      "A database of the Supreme Court and High Courts, with tribunals being added and new judgments added every day.",
      "Search by words, party, judge, section or meaning, with landmark judgments and overruled judgments marked.",
    ],
  },
  {
    id: "drafting", name: "Praroop", fn: "Drafting", icon: "pen",
    tagline: "Drafts in your format, from your own files.",
    short: "Petitions, notices and replies prepared from the matter file.",
    points: [
      "Petitions, suits, applications, replies, notices, affidavits and letters, prepared from the papers in the matter file in your court's format.",
      "Your own templates and letterhead; download as Word or PDF.",
    ],
  },
  {
    id: "calendar", name: "Panchang", fn: "Calendar", icon: "calendar",
    tagline: "Every date in one place.",
    short: "Hearings, deadlines, holidays and reminders together.",
    points: ["Hearings, deadlines, holidays and reminders in one calendar, on your phone and your computer."],
  },
  {
    id: "tasks", name: "Karya", fn: "Tasks", icon: "check",
    tagline: "Nothing falls through the cracks.",
    short: "To-dos for you and your team, with reminders.",
    points: ["To-dos for you and your team, with due dates, assignees and reminders, linked to the matter they belong to."],
  },
  {
    id: "appointments", name: "Samay", fn: "Appointments", icon: "pin",
    tagline: "Clients book, pay and meet you online.",
    short: "Online booking, advance fee and video consultation.",
    points: [
      "Clients book a slot on your website, pay the fee in advance and meet you by video.",
      "The link, reminders and receipt go out automatically.",
    ],
  },
  {
    id: "email", name: "Patra", fn: "Email", icon: "mail",
    tagline: "Your firm's own email, inside the office.",
    short: "Business email, filed under the right client and matter.",
    points: ["Your firm's own business email, inside the office, with every mail filed under the right client and matter."],
  },
  {
    id: "payments", name: "Shulk", fn: "Payments", icon: "swap",
    tagline: "Get paid the way your clients prefer.",
    short: "UPI QR, UPI ID, payment links, cards and bank transfer.",
    points: [
      "UPI QR code, UPI ID, payment links, cards and bank transfer.",
      "Payment reminders go out automatically, and money lands straight in your firm's bank account.",
    ],
  },
  {
    id: "accounts", name: "Lekha", fn: "Accounts", icon: "receipt",
    tagline: "Simple enough for anyone, complete enough for your CA.",
    short: "GST invoices, receipts, ledgers and reports.",
    points: [
      "GST invoices on your letterhead, receipts, ledgers and bank reconciliation.",
      "Reports ready for your CA, and invoices sent as PDF by email or WhatsApp.",
    ],
  },
  {
    id: "documents", name: "Kosh", fn: "Documents", icon: "folder",
    tagline: "Every paper in its place, in your own cloud.",
    short: "Files in your own Google Drive, client by client.",
    points: [
      "Every file kept in your own Google Drive, client by client and matter by matter.",
      "A shared folder for each client.",
    ],
  },
  {
    id: "acts", name: "Vidhi", fn: "Acts & Rules", icon: "layers",
    tagline: "The law at your fingertips.",
    short: "Bare acts, rules, forms, court fees and stamp duty.",
    points: ["Bare acts, rules, notifications, forms, court fees and stamp duty."],
  },
  {
    id: "translation", name: "Anuvad", fn: "Translation", icon: "file",
    tagline: "Any document, read and made clear.",
    short: "Regional-language and handwritten papers into clean English.",
    points: ["Bengali, Hindi and other regional-language documents, as well as handwritten and damaged papers, read and turned into clean English."],
  },
  {
    id: "clients", name: "Pakshkar", fn: "Clients", icon: "users",
    tagline: "Your clients, always informed.",
    short: "Each client sees their own cases, dates and documents.",
    points: ["Each client sees their own cases, dates, orders, invoices and shared documents, so your office gets fewer calls."],
  },
];

export const replaces: [string, string][] = [
  ["Case management software", "Dainandini"],
  ["A judgment database subscription", "Nirnay"],
  ["An AI legal research tool", "Medha"],
  ["A drafting tool", "Praroop"],
  ["A business email service", "Patra"],
  ["Appointment booking software", "Samay"],
  ["A payment collection set-up", "Shulk"],
  ["Accounting and invoicing software", "Lekha"],
  ["Cloud document storage", "Kosh (your own Google Drive)"],
  ["A task manager", "Karya"],
  ["A chat app for clients", "Sampark"],
];
