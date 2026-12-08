import fs from "fs"; import { marked } from "marked";
const spec = fs.readFileSync("/home/claude/vk/design/spec-final.md", "utf8").split("\n");
const pages = [["7.13", "privacy"], ["7.14", "terms"], ["7.15", "refunds"], ["7.16", "delivery"], ["7.17", "account-deletion"], ["7.18", "disclaimer"]];
const out = {};
for (const [num, slug] of pages) {
  const start = spec.findIndex((l) => l.startsWith(`### ${num} `));
  let end = spec.findIndex((l, i) => i > start && (l.startsWith("### ") || l.startsWith("---")));
  const lines = spec.slice(start + 1, end);
  const title = lines.find((l) => l.startsWith("H1:")).replace(/^H1:\s*\*\*(.*)\*\*\s*$/, "$1");
  const intro = lines.find((l) => l.startsWith("Intro:")).replace(/^Intro:\s*/, "");
  const sections = []; let cur = null;
  for (const l of lines) {
    const h = l.match(/^\*\*(\d+)\. (.+?)\*\*(.*)$/);
    if (h) { cur = { n: h[1], title: h[2], md: [] }; sections.push(cur); if (h[3].trim()) cur.md.push(h[3].replace(/^\s*\(render as.*?\)\s*/, "")); continue; }
    if (!cur || l.startsWith("(Contact block") ) continue;
    cur.md.push(l);
  }
  const names = {"/legal/account-deletion/":"account deletion page","/pricing/":"Pricing page","/legal/refunds/":"Refund and Cancellation Policy","/legal/delivery/":"Shipping and Delivery Policy","/legal/privacy/":"Privacy Policy","/legal/terms/":"Terms of Service"};
  const fix = (s) => { for (const [p, n] of Object.entries(names)) { s = s.split(`${n} (\`${p}\`)`).join(`[${n}](${p})`); } return s.replace(/\s?\(`(\/[a-z\-\/]+\/)`\)/g, (_, p) => ` ([${names[p] || p}](${p}))`).replace(/`(\/[a-z\-\/]+\/)`/g, (_, p) => `[${names[p] || p}](${p})`)
    .replace(/\[P button: Email a deletion request → `(mailto:[^`]+)`\]/, (_, u) => `<a class="btn btn-primary btn-inline" href="${u}">Email a deletion request</a>`); };
  for (const s of sections) {
    let md = fix(s.md.join("\n").trim());
    s.html = marked.parse(md, { gfm: true });
    s.id = s.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    delete s.md;
  }
  out[slug] = { title, intro: marked.parseInline(fix(intro)), sections };
}
fs.writeFileSync("src/data/legal.json", JSON.stringify(out, null, 1));
console.log(Object.entries(out).map(([k, v]) => `${k}: ${v.sections.length} sections`).join("\n"));
