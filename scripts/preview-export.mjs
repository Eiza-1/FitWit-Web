// Builds the static preview copy of the site for GitHub Pages, in out/.
// The live site needs a server; this renders every page once per region with a fixed region,
// saves the HTML and copies the assets, then checks that every local link resolves to a file.
import { spawn, spawnSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, extname, join } from "node:path";

const ROOT = process.env.PREVIEW_ROOT_PATH || "/FitWit-Web";
const ORIGIN = process.env.PREVIEW_ORIGIN || "https://eiza-1.github.io";
const LIVE = (process.env.NEXT_PUBLIC_LIVE_URL || "").replace(/\/+$/, "");
const PORT = 3300;
const OUT = "out";
const windows = process.platform === "win32";

const routes = [
  "/",
  "/product",
  "/train",
  "/nutrition",
  "/coach",
  "/progress",
  "/community",
  "/about",
  "/waitlist",
  "/waitlist/remove",
  "/contact",
  "/privacy",
  "/terms",
  "/credits",
];
const files = ["/icon.svg", "/apple-icon.png"];
const variants = [
  { region: "global", sub: "" },
  { region: "west-africa", sub: "/west-africa" },
];

const env = (base) => ({
  ...process.env,
  NEXT_PUBLIC_PREVIEW: "true",
  NEXT_PUBLIC_BASE_PATH: base,
  NEXT_PUBLIC_PREVIEW_ROOT: ROOT,
  NEXT_PUBLIC_SITE_URL: ORIGIN + base,
  SITE_INDEXABLE: "",
  SUPABASE_URL: "",
  SUPABASE_SERVICE_ROLE_KEY: "",
  RESEND_API_KEY: "",
  APP_SECRET: "",
});

function run(command, args, options) {
  const result = spawnSync(command, args, { stdio: "inherit", shell: windows, ...options });
  if (result.status !== 0) throw new Error(`${command} ${args.join(" ")} failed`);
}

function stop(server) {
  if (windows) spawnSync("taskkill", ["/pid", String(server.pid), "/T", "/F"], { stdio: "ignore" });
  else process.kill(-server.pid, "SIGTERM");
}

async function waitFor(url) {
  for (let attempt = 0; attempt < 60; attempt++) {
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }
  throw new Error(`Server did not start at ${url}`);
}

async function save(url, path, expectedStatus = 200) {
  const response = await fetch(url);
  if (response.status !== expectedStatus) throw new Error(`${url} returned ${response.status}`);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, Buffer.from(await response.arrayBuffer()));
}

async function exportVariant({ region, sub }) {
  const base = ROOT + sub;
  const target = join(OUT, sub);
  console.log(`\nBuilding the ${region} copy at ${base}`);
  rmSync(".next", { recursive: true, force: true });
  run("npx", ["next", "build"], { env: env(base) });

  const server = spawn("npx", ["next", "start", "-p", String(PORT)], {
    env: { ...env(base), PREVIEW_REGION: region },
    shell: windows,
    detached: !windows,
    stdio: "ignore",
  });
  try {
    const origin = `http://localhost:${PORT}${base}`;
    await waitFor(`${origin}/`);
    for (const route of routes) {
      await save(origin + route, join(target, route, "index.html"));
    }
    for (const file of files) await save(origin + file, join(target, file));
    await save(`${origin}/__missing-page`, join(target, "404.html"), 404);
  } finally {
    stop(server);
  }
  cpSync(join(".next", "static"), join(target, "_next", "static"), { recursive: true });
  cpSync("public", target, { recursive: true });
}

function* htmlFiles(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* htmlFiles(path);
    // A 404 page's region switch points at the missing address itself, by design.
    else if (name.endsWith(".html") && name !== "404.html") yield path;
  }
}

// Every same-site reference in the saved pages must point at a file in out/.
function verify() {
  const missing = new Set();
  const pattern = /(?:src|href|content|poster|srcSet|srcset)="([^"]+)"/g;
  for (const page of htmlFiles(OUT)) {
    const html = readFileSync(page, "utf8");
    for (const [, value] of html.matchAll(pattern)) {
      for (const candidate of value.split(",").map((part) => part.trim().split(" ")[0])) {
        const url = candidate.replace(/&amp;/g, "&");
        if (!url.startsWith(`${ROOT}/`) && url !== ROOT) continue;
        const path = decodeURIComponent(url.slice(ROOT.length).split(/[?#]/)[0]) || "/";
        const file = join(OUT, path);
        const resolved = path.endsWith("/") || !extname(path) ? join(file, "index.html") : file;
        if (!existsSync(resolved) && !existsSync(file)) missing.add(`${url} (in ${page})`);
      }
    }
  }
  if (missing.size) throw new Error(`Broken references:\n${[...missing].join("\n")}`);
}

if (!LIVE)
  throw new Error(
    "Set NEXT_PUBLIC_LIVE_URL to the live site, for example https://fitwit-web.vercel.app",
  );

// Every waitlist button leads to /waitlist, which in the preview must send people to the live site.
function verifyWaitlist() {
  for (const { sub } of variants) {
    const html = readFileSync(join(OUT, sub, "waitlist", "index.html"), "utf8");
    if (
      !html.includes(`href="${LIVE}/waitlist"`) ||
      html.includes('aria-label="Join the waitlist"')
    ) {
      throw new Error(`The ${sub || "global"} waitlist page does not point to ${LIVE}/waitlist`);
    }
  }
}

rmSync(OUT, { recursive: true, force: true });
for (const variant of variants) await exportVariant(variant);
// Without this, GitHub Pages runs Jekyll, which drops folders starting with "_" such as _next.
writeFileSync(join(OUT, ".nojekyll"), "");
verify();
verifyWaitlist();
console.log(`\nPreview copy ready in ${OUT}/`);
