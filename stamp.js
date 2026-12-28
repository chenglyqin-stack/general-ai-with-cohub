// Run `node stamp.js` before each push. It marks the site with a new version,
// so students' browsers load the changed files instead of old saved copies.
const fs = require("fs"), path = require("path"), { createHash } = require("crypto");
const docs = path.join(__dirname, "docs"), page = path.join(docs, "index.html");
const clean = fs.readFileSync(page, "utf8").replace(/\?v=\w+/g, "").replace(/<meta name="version".*\n/, "");
const hash = createHash("sha256").update(clean);
for (const f of fs.readdirSync(docs, { recursive: true }).sort()) {
  const full = path.join(docs, f);
  if (f !== "index.html" && f !== "version.txt" && fs.statSync(full).isFile()) hash.update(f).update(fs.readFileSync(full));
}
const v = hash.digest("hex").slice(0, 10);
fs.writeFileSync(page, clean
  .replace(/((?:src|href)="(?:assets|content)\/[^"]+\.(?:js|css))"/g, `$1?v=${v}"`)
  .replace("<title>", `<meta name="version" content="${v}">\n<title>`));
fs.writeFileSync(path.join(docs, "version.txt"), v + "\n");
console.log(v);
