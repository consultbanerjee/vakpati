import fs from "fs"; import path from "path";
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith(".html") ? [path.join(d, e.name)] : []);
for (const f of walk("dist")) {
  let s = fs.readFileSync(f, "utf8");
  if (!s.includes("<!--email_off-->")) s = s.replace(/<body([^>]*)>/, "<body$1><!--email_off-->").replace("</body>", "<!--/email_off--></body>");
  fs.writeFileSync(f, s);
}
console.log("post-processed");
