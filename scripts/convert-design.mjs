// Converts Pawly design canvas (.dc.html) app-screen artboards into React components.
// Usage: node scripts/convert-design.mjs <design project folder> <repo root>
import fs from "node:fs";
import path from "node:path";

const SRC = process.argv[2];
const OUT = process.argv[3];

const SITE = {
  // `demo`: insert the live app demo after this many top-level sections.
  Landing: { route: "/", dir: "", title: "Pawly: Pet care for every kind of pet", demo: 3 },
  SiteFeatures: { route: "/features", dir: "features" },
  SitePets: { route: "/pets", dir: "pets" },
  SiteStories: { route: "/stories", dir: "stories" },
  SiteScreens: { route: "/app-screens", dir: "app-screens", demo: 1 },
  SiteVets: { route: "/vets", dir: "vets" },
  SitePricing: { route: "/pricing", dir: "pricing" },
};
const SCREENS = [
  "Main", "SignIn", "Otp", "Species", "PetDetails", "HealthInfo", "Routine", "Home",
  "QuickLog", "HealthLog", "MyPets", "Notifications", "ReminderSettings", "Timeline",
  "Vaccines", "Insights", "FindVet", "VetProfile", "BookSlot", "Payment", "Confirmed",
  "Appointments", "Chat", "Video", "Prescription", "Review", "Plans", "Profile",
];

// ---------- parsing ----------
const VOID = new Set(["meta", "link", "img", "br", "hr", "input", "source", "area", "col", "wbr"]);
function parse(html) {
  const root = { tag: "#root", attrs: [], children: [] };
  const stack = [root];
  const re = /<!--[\s\S]*?-->|<\/([a-zA-Z][\w-]*)\s*>|<([a-zA-Z][\w-]*)((?:\s+[^\s=/>]+(?:\s*=\s*(?:"[^"]*"|'[^']*'))?)*)\s*(\/?)>|([^<]+)/g;
  let m;
  while ((m = re.exec(html))) {
    const top = stack[stack.length - 1];
    if (m[0].startsWith("<!--")) continue;
    if (m[1]) {
      const t = m[1].toLowerCase();
      for (let i = stack.length - 1; i > 0; i--) {
        if (stack[i].tag.toLowerCase() === t) { stack.length = i; break; }
      }
    } else if (m[2]) {
      const attrs = [];
      const ar = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'))?/g;
      let a;
      while ((a = ar.exec(m[3] || ""))) attrs.push([a[1], a[2] ?? a[3] ?? null]);
      const node = { tag: m[2], attrs, children: [] };
      top.children.push(node);
      if (!m[4] && !VOID.has(m[2].toLowerCase())) stack.push(node);
    } else if (m[5] != null) {
      top.children.push({ text: m[5] });
    }
  }
  return root;
}
const attr = (n, k) => (n.attrs || []).find((a) => a[0] === k)?.[1];
function find(n, pred) {
  if (pred(n)) return n;
  for (const c of n.children || []) { const r = find(c, pred); if (r) return r; }
  return null;
}
function textOf(n) { return n.text ?? (n.children || []).map(textOf).join(""); }

// ---------- styles ----------
const FONT_FIX = (v) =>
  v.replace(/'Poppins'/g, "var(--font-display)").replace(/'Plus Jakarta Sans'/g, "var(--font-jakarta)");
function parseStyle(s) {
  const out = [];
  for (const part of s.split(";")) {
    const i = part.indexOf(":");
    if (i < 0) continue;
    const k = part.slice(0, i).trim();
    const v = part.slice(i + 1).trim();
    if (k && v) out.push([k, v]);
  }
  return out;
}
const camel = (k) => (k.startsWith("-webkit-") ? "Webkit" + camel(k.slice(8)).replace(/^./, (c) => c.toUpperCase()) : k.replace(/-([a-z])/g, (_, c) => c.toUpperCase()));
const px = (v) => { const m = /^(-?[\d.]+)px$/.exec(v); return m ? +m[1] : null; };
const r = (n) => Math.round(n * 100) / 100;
const fluid = (v, min) => `clamp(${Math.round(min)}px, ${r(v / 12)}vw, ${v}px)`;

// Responsive rewrites for marketing pages (never applied inside phone screens).
function responsive(decls, ctx) {
  const map = new Map(decls);
  // Calmer, more grown-up styling: softer corners, no heavy weights or italics.
  const rad = px(map.get("border-radius") || "");
  if (rad && rad >= 24) {
    const w = px(map.get("width") || ""), h = px(map.get("height") || "");
    const round = (w && Math.abs(w - rad * 2) <= 2) || (h && Math.abs(h - rad * 2) <= 2);
    if (!round) map.set("border-radius", `${Math.round(Math.max(18, rad * 0.6))}px`);
  }
  if (map.get("font-weight") === "800" || map.get("font-weight") === "700") map.set("font-weight", "600");
  if (map.get("font-style") === "italic") map.delete("font-style");
  if (map.get("border-bottom") === "2px solid #1E2A2B") map.set("border-bottom", "1px solid #E9E4DB");
  // Flat decorative bubbles -> soft light glows.
  if (map.get("position") === "absolute" && map.get("background") === "#14918A") {
    map.set("filter", "blur(56px)");
    map.set("opacity", "0.6");
  }
  // Arch tiles: icons were bottom-aligned for full-bleed art; center the line icons.
  if (/ 0 0$/.test(map.get("border-radius") || "") && map.get("align-items") === "flex-end") map.set("align-items", "center");
  const fs = px(map.get("font-size") || "");
  if (fs && fs >= 28) {
    const min = fs >= 150 ? 84 : fs >= 70 ? 42 : Math.max(26, fs * 0.62);
    map.set("font-size", fluid(fs, min));
    const ls = px(map.get("letter-spacing") || "");
    if (ls) map.set("letter-spacing", `${r(ls / fs)}em`);
  }
  const isContainer = map.get("max-width") === "1200px" && map.get("margin") === "0 auto";
  const pad = map.get("padding");
  if (pad && /px/.test(pad)) {
    const parts = pad.split(/\s+/);
    if (isContainer && parts.length === 2) {
      const [v, h] = parts.map(px);
      map.set("padding", `${v ? fluid(v, v * 0.6) : 0} ${h ? `clamp(16px, 4vw, ${h}px)` : 0}`);
    } else {
      map.set("padding", parts.map((p) => { const n = px(p); return n && n >= 36 ? fluid(n, Math.max(20, n * 0.5)) : p; }).join(" "));
    }
  }
  const gap = map.get("gap");
  if (gap) {
    map.set("gap", gap.split(/\s+/).map((p) => { const n = px(p); return n && n >= 40 ? fluid(n, 24) : p; }).join(" "));
  }
  for (const k of ["margin-top", "margin-bottom"]) {
    const n = px(map.get(k) || "");
    if (n && n >= 56) map.set(k, fluid(n, n * 0.55));
  }
  // Fixed-size art compositions get scaled down on small screens via CSS zoom classes.
  if (map.get("position") === "relative" && ["1000px", "400px"].includes(map.get("width")) && map.get("height")) {
    ctx.addClass = `fit-${px(map.get("width"))}`;
  }
  if (map.get("flex") === "1 1 300px" && map.get("display") === "flex" && !map.has("flex-wrap") && map.get("justify-content") === "center") {
    map.set("flex-wrap", "wrap");
  }
  if (map.get("display") === "inline-flex" && (px(map.get("height") || "") || 0) >= 54 && map.get("white-space") === "nowrap") {
    ctx.addClass = "btn-lg";
  }
  return [...map];
}

function styleObj(s, site, ctx) {
  const dedup = new Map();
  for (const [k, v] of parseStyle(FONT_FIX(s))) { dedup.delete(k); dedup.set(k, v); }
  let decls = [...dedup];
  if (site) decls = responsive(decls, ctx);
  return "{{" + decls.map(([k, v]) => `${camel(k)}: ${JSON.stringify(v)}`).join(", ") + "}}";
}

// ---------- JSX emit ----------
const ATTR_MAP = { class: "className", for: "htmlFor", tabindex: "tabIndex", readonly: "readOnly", "xlink:href": "xlinkHref", autocomplete: "autoComplete", maxlength: "maxLength" };
const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", middot: "·", mdash: "—", ndash: "–", hellip: "…", rarr: "→", larr: "←", times: "×", copy: "©", bull: "•" };
const decode = (s) => s.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (m, e) =>
  e[0] === "#" ? String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENT[e] ?? m);

let CUR = null; // site page being converted
// Link into the live demo, opened on a given screen.
const demoHref = (screen) => (CUR?.demo != null ? "" : "/app-screens") + `#try-${screen}`;
function siteHref(h) {
  const m = /^([A-Za-z]+)\.dc\.html(#.*)?$/.exec(h);
  if (!m) return h;
  if (SITE[m[1]]) return SITE[m[1]].route + (m[2] || "");
  if (SCREENS.includes(m[1])) return demoHref(m[1]);
  return h;
}
const SCREEN_TITLES = {
  Main: "Welcome", SignIn: "Sign in", Otp: "Verify OTP", Species: "Choose species", PetDetails: "Pet details",
  HealthInfo: "Health background", Routine: "Routine setup", Home: "Home", QuickLog: "Quick log",
  HealthLog: "Weight and symptoms", MyPets: "My pets", Notifications: "Notifications",
  ReminderSettings: "Reminder settings", Timeline: "Health timeline", Vaccines: "Vaccinations",
  Insights: "Insights", FindVet: "Find a vet", VetProfile: "Vet profile", BookSlot: "Book a slot",
  Payment: "Payment", Confirmed: "Booking confirmed", Appointments: "Appointments", Chat: "Chat with vet",
  Video: "Video consultation", Prescription: "Prescription", Review: "Review vet", Plans: "Plans",
  Profile: "Profile and privacy",
};

function emit(n, o, depth = 0) {
  if (n.text != null) {
    if (!n.text.trim()) return n.text.includes("\n") ? "" : `{" "}`;
    const txt = decode(n.text).replace(/\s*\n\s*/g, " ");
    if (!o.site && /[A-Za-z]/.test(txt)) {
      // App screen copy goes through the translator so the demo can switch language.
      const lead = /^\s/.test(txt) ? `{" "}` : "";
      const trail = /\s$/.test(txt) ? `{" "}` : "";
      return `${lead}{t(${JSON.stringify(txt.trim())})}${trail}`;
    }
    return `{${JSON.stringify(txt)}}`;
  }
  const tag = n.tag;
  if (tag === "dc-import") {
    const name = attr(n, "name");
    o.imports.add(name);
    return `<${name}Screen />`;
  }
  if (o.replace) { const rep = o.replace(n); if (rep != null) return rep; }
  const st = attr(n, "style") || "";
  // Phone mockup frame -> realistic iPhone component.
  if (o.site && tag === "div" && /background:#1E2A2B/.test(st) && /padding:8px/.test(st)) {
    const imp = find(n, (c) => c.tag === "dc-import");
    if (imp) {
      const name = attr(imp, "name");
      const w = +(/(?:^|;)width:(\d+)px/.exec(st)?.[1] || 258);
      o.imports.add(name);
      o.usesIPhone = true;
      const label = `Open “${SCREEN_TITLES[name]}” in the live demo`;
      return `<IPhone width={${w}} href=${JSON.stringify(demoHref(name))} label=${JSON.stringify(label)}><${name}Screen /></IPhone>`;
    }
  }
  // Cartoon pet illustrations -> clean line icons.
  if (tag === "svg" && attr(n, "viewBox") === "0 0 120 120" && attr(n, "aria-label")) {
    const w = +(attr(n, "width") || 64);
    const size = Math.round(Math.min(64, Math.max(18, w * 0.46)));
    o.usesPetIcon = true;
    return `<PetIcon kind=${JSON.stringify(attr(n, "aria-label"))} size={${size}} color=${JSON.stringify(o.site ? "#2B6B63" : "#0F766E")} />`;
  }
  const ctx = {};
  let isLink = false;
  const props = [];
  // Big stat numbers count up when scrolled into view.
  if (o.site && n.children.length === 1 && n.children[0].text && /^\d+\+?$/.test(n.children[0].text.trim()) && (px(/font-size:(\d+px)/.exec(st)?.[1] || "") || 0) >= 50) {
    props.push("data-count");
  }
  for (const [k0, v] of n.attrs) {
    let k = ATTR_MAP[k0] ?? k0;
    if (k === "style") {
      // White bands become translucent so the scroll-driven page tint shows through.
      let sv = o.site && tag === "section" ? v.replace(/background:#FFFFFF/i, "background:rgba(255,255,255,.55)") : v;
      // FAQ items sit in a column: a 480px flex-basis there means 480px *tall*. Make them full-width, content height.
      if (o.site && tag === "details") sv = sv.replace(/flex:[^;]*;?|align-self:[^;]*;?/g, "") + ";width:100%";
      props.push(`style=${styleObj(sv, o.site, ctx)}`);
      continue;
    }
    if (k === "href" && v != null) {
      if (!o.site && /\.dc\.html/.test(v)) {
        // Inside app screens, links drive the interactive prototype.
        const to = v.replace(/\.dc\.html.*$/, "");
        props.push(`href="#${to}" data-to="${to}"`);
        continue;
      }
      const h = siteHref(v);
      if (o.site && h.startsWith("/")) isLink = true;
      props.push(`href=${JSON.stringify(h)}`);
      continue;
    }
    if (!k.startsWith("aria-") && !k.startsWith("data-") && k.includes("-")) k = camel(k);
    if (k === "viewbox") k = "viewBox";
    if (!o.site && k === "aria-label" && v) { props.push(`aria-label={t(${JSON.stringify(decode(v))})}`); continue; }
    props.push(v == null ? k : `${k}=${JSON.stringify(decode(v))}`);
  }
  if (ctx.addClass) {
    const i = props.findIndex((p) => p.startsWith("className="));
    if (i >= 0) props[i] = props[i].replace(/"$/, ` ${ctx.addClass}"`);
    else props.unshift(`className="${ctx.addClass}"`);
  }
  const t = isLink ? "Link" : tag;
  if (isLink) o.usesLink = true;
  const open = `<${t}${props.length ? " " + props.join(" ") : ""}`;
  const kids = n.children.map((c) => emit(c, o, depth + 1)).join("");
  return kids ? `${open}>${kids}</${t}>` : `${open} />`;
}

function body(file) {
  const root = parse(fs.readFileSync(path.join(SRC, file), "utf8"));
  const xdc = find(root, (n) => n.tag === "x-dc");
  const main = xdc.children.find((c) => c.tag === "div");
  const title = textOf(find(root, (n) => n.tag === "title") || { text: "" });
  return { main, title };
}

function writeFile(rel, content) {
  const p = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content);
}

const header = "// Generated from the Pawly design canvas. Edit freely.\n";

// ---------- phone screens ----------
for (const name of SCREENS) {
  const { main } = body(`${name}.dc.html`);
  const o = { site: false, imports: new Set() };
  const jsx = emit(main, o);
  writeFile(`components/screens/${name}.tsx`,
    `${header}import type { ScreenProps } from "./types";\n${o.usesPetIcon ? `import PetIcon from "@/components/ui/PetIcon";\n` : ""}\n` +
    `export default function ${name}Screen({ t = (s) => s }: ScreenProps) {\n  return (\n    ${jsx}\n  );\n}\n`);
}

writeFile("components/screens/index.ts",
  `${header}import type { ComponentType } from "react";\nimport type { ScreenProps } from "./types";\n` +
  SCREENS.map((s) => `import ${s}Screen from "./${s}";`).join("\n") +
  `\n\nexport type { ScreenProps };\n\nexport const SCREENS = {\n${SCREENS.map((s) => `  ${s}: ${s}Screen,`).join("\n")}\n} satisfies Record<string, ComponentType<ScreenProps>>;\n\n` +
  `export type ScreenName = keyof typeof SCREENS;\n\n` +
  `export const SCREEN_NAMES = Object.keys(SCREENS) as ScreenName[];\n\n` +
  `export const isScreen = (s: string): s is ScreenName => s in SCREENS;\n`);

// Marketing pages are hand-built in app/[lang]; this script only generates app screens.
console.log("done");
