import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(readFileSync(join(root, "src/data/manifest.json"), "utf8"));
const publicDir = join(root, "public");
const expected = new Set();

function add(path) {
  if (!path) return;
  expected.add(String(path).replace(/^\/+/, ""));
}

add(manifest.profile.cover_photo.file);
for (const video of manifest.videos_ugc) {
  add(video.file);
  add(video.poster);
}
for (const video of manifest.videos_editing_viralized) {
  add(video.file);
  add(video.poster);
}
add(manifest.strategic_numbers.managed_accounts.fortius_volleyball_club.evidence);
add(manifest.strategic_numbers.managed_accounts.vincula_festival.evidence);
for (const video of manifest.strategic_numbers.managed_accounts.fortius_volleyball_club.videos) add(video.file);
for (const reel of manifest.strategic_numbers.managed_accounts.vincula_festival.reels) add(reel.file);
for (const project of manifest.strategic_numbers.managed_accounts.other_documented_experience) {
  for (const file of project.assets ?? []) add(file);
}
for (const spread of manifest.design_visual_identity) add(spread.file);

let problems = 0;
for (const file of expected) {
  if (!existsSync(join(publicDir, file))) {
    console.error(`Falta el archivo público: ${file}`);
    problems += 1;
  }
}

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

for (const file of walk(join(publicDir, "videos"))) {
  const rel = relative(publicDir, file).split("\\").join("/");
  if (file.endsWith(".mp4") && !expected.has(rel)) {
    console.error(`Video público que no está en el manifest: ${rel}`);
    problems += 1;
  }
}

if (manifest.contact.whatsapp.publish !== false) {
  console.error("WhatsApp debe permanecer sin publicar.");
  problems += 1;
}

const forbidden = [/cristal/i, /crystal/i, /modelaje/i, /limited\s+republic/i, /310\s*844\s*2199/, /\+57\b/];

function scan(target) {
  const info = statSync(target);
  if (info.isDirectory()) {
    if (["node_modules", "dist", ".git"].includes(target.split("/").at(-1))) return;
    for (const entry of readdirSync(target)) scan(join(target, entry));
    return;
  }
  if (!/\.(tsx?|css|html|json|md|svg|mjs)$/.test(target)) return;
  const text = readFileSync(target, "utf8");
  for (const pattern of forbidden) {
    if (pattern.test(text)) {
      console.error(`Patrón no permitido ${pattern} en ${relative(root, target)}`);
      problems += 1;
    }
  }
}

scan(join(root, "src"));
scan(join(root, "public"));
scan(join(root, "index.html"));
scan(join(root, "README.md"));

if (problems > 0) {
  console.error(`${problems} problema(s) de inventario.`);
  process.exit(1);
}

console.log(`Inventario verificado: ${expected.size} archivos referenciados.`);
