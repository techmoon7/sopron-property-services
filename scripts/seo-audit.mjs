import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const site = "https://sopronpropertyservices.hu";
const routes = {
  home: { de: "/", hu: "/hu/" },
  maintenance: { de: "/property-maintenance-sopron.html", hu: "/hu/ingatlan-karbantartas-sopron.html" },
  handyman: { de: "/handyman-services-sopron.html", hu: "/hu/ezermester-sopron.html" },
  painting: { de: "/painting-wall-repairs-sopron.html", hu: "/hu/szobafestes-faljavitas-sopron.html" },
  gardde: { de: "/garden-maintenance-sopron.html", hu: "/hu/kertfenntartas-sopron.html" },
  cleaning: { de: "/cleaning-services-sopron.html", hu: "/hu/takaritas-sopron.html" },
  airbnb: { de: "/airbnb-property-maintenance-sopron.html", hu: "/hu/airbnb-karbantartas-sopron.html" },
  foreignOwners: {
    de: "/property-management-for-foreign-owners-sopron.html",
    hu: "/hu/ingatlankezeles-kulfoldi-tulajdonosoknak-sopron.html",
  },
  impresszum: { de: "/impresszum.html", hu: "/hu/impresszum.html" },
  privacy: { hu: "/hu/adatkezelesi-tajekoztato.html" },
};

// Legal pages (imprint, privacy notice) carry no schema and are not service pages.
const legalPages = new Set(["impresszum", "privacy"]);
const pages = Object.entries(routes).flatMap(([key, value]) =>
  ["de", "hu"].filter((lang) => value[lang]).map((lang) => {
    const urlPath = value[lang];
    const file =
      urlPath === "/"
        ? "index.html"
        : urlPath === "/hu/"
          ? "hu/index.html"
          : urlPath.replace(/^\//, "");
    return { key, lang, path: urlPath, file, url: `${site}${urlPath}` };
  })
);

const errors = [];
const fail = (message) => errors.push(message);
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}=["']([^"']*)["']`, "i"))?.[1] || "";
const tags = (html, pattern) => [...html.matchAll(pattern)].map((match) => match[0]);
const contentAttr = (html, selector) => html.match(selector)?.[1] || "";
const stripTags = (html) => html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

const decodeEntities = (text) =>
  text
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&([a-z]+);/gi, (entity, name) => ({ eacute: "é", aacute: "á", iacute: "í", oacute: "ó", uacute: "ú", ouml: "ö", uuml: "ü" })[name] || entity);
const normalizeText = (text) => decodeEntities(text).replace(/\s+/g, " ").trim();
const languages = Object.keys(routes.home);
const defaultLanguage = languages[0];
const alternatesByUrl = new Map();
const seenTitles = new Map();
const seenDescriptions = new Map();

const routeByPath = new Map();
pages.forEach((page) => {
  routeByPath.set(page.path, page);
  if (page.path === "/") routeByPath.set("/index.html", page);
  if (page.path === "/hu/") routeByPath.set("/hu/index.html", page);
});

const internalFileForHref = (fromFile, href) => {
  if (!href || href.startsWith("#")) return null;
  if (/^(tel:|mailto:|sms:|whatsapp:|javascript:)/i.test(href)) return null;
  if (/^https?:\/\//i.test(href) && !href.startsWith(site)) return null;

  let raw = href.startsWith(site) ? href.slice(site.length) || "/" : href;
  raw = raw.split("#")[0].split("?")[0];
  if (!raw) return null;

  if (raw.startsWith("/")) {
    const route = routeByPath.get(raw);
    if (route) return route.file;
    return raw.replace(/^\//, "");
  }

  const resolved = path
    .normalize(path.join(path.dirname(fromFile), raw))
    .replaceAll(path.sep, "/");
  const route = [...routeByPath.values()].find((page) => page.file === resolved);
  return route?.file || resolved;
};

for (const page of pages) {
  if (!fs.existsSync(path.join(root, page.file))) fail(`${page.file}: file missing`);
  const html = read(page.file);
  const head = html.match(/<head[\s\S]*?<\/head>/i)?.[0] || "";
  const body = html.match(/<body[\s\S]*?<\/body>/i)?.[0] || "";

  const htmlTag = html.match(/<html[^>]*>/i)?.[0] || "";
  if (attr(htmlTag, "lang") !== page.lang) fail(`${page.file}: html lang is not ${page.lang}`);
  if (attr(htmlTag, "data-page-language") !== page.lang) fail(`${page.file}: data-page-language is not ${page.lang}`);

  const titleCount = tags(head, /<title[\s\S]*?<\/title>/gi).length;
  if (titleCount !== 1) fail(`${page.file}: expected exactly one title, found ${titleCount}`);
  const title = contentAttr(head, /<title>([\s\S]*?)<\/title>/i);
  if (!title.trim()) fail(`${page.file}: title is empty`);

  seenTitles.set(title.trim(), [...(seenTitles.get(title.trim()) || []), page.file]);
  const descriptions = tags(head, /<meta\s+name=["']description["'][^>]*>/gi);
  const descriptionText = attr(descriptions[0] || "", "content").trim();
  seenDescriptions.set(descriptionText, [...(seenDescriptions.get(descriptionText) || []), page.file]);
  if (descriptions.length !== 1) fail(`${page.file}: expected exactly one meta description, found ${descriptions.length}`);
  if (!attr(descriptions[0] || "", "content").trim()) fail(`${page.file}: meta description is empty`);
  if (/<meta\s+name=["']keywords["']/i.test(head)) fail(`${page.file}: meta keywords must not be present`);

  const robots = tags(head, /<meta\s+name=["']robots["'][^>]*>/gi);
  if (robots.length !== 1 || !/index,\s*follow/i.test(attr(robots[0] || "", "content"))) fail(`${page.file}: robots meta must be index, follow`);

  const canonicals = tags(head, /<link\s+rel=["']canonical["'][^>]*>/gi);
  if (canonicals.length !== 1 || attr(canonicals[0] || "", "href") !== page.url) fail(`${page.file}: canonical mismatch`);

  const pageAlternates = {};
  for (const tag of tags(head, /<link\s+rel=["']alternate["'][^>]*hreflang=["'][^"']+["'][^>]*>/gi)) {
    pageAlternates[attr(tag, "hreflang")] = attr(tag, "href");
  }
  alternatesByUrl.set(page.url, pageAlternates);
  if (languages.every((lang) => routes[page.key][lang])) {
    for (const lang of languages) {
      if (pageAlternates[lang] !== `${site}${routes[page.key][lang]}`) fail(`${page.file}: missing ${lang} hreflang`);
    }
    if (pageAlternates["x-default"] !== `${site}${routes[page.key][defaultLanguage]}`) fail(`${page.file}: missing x-default hreflang`);
  } else if (Object.keys(pageAlternates).length) {
    // A page without a translation (yet) must not point search engines to one.
    fail(`${page.file}: single-language page must not carry hreflang alternates`);
  }

  const h1s = tags(body, /<h1\b[\s\S]*?<\/h1>/gi);
  if (h1s.length !== 1) fail(`${page.file}: expected exactly one H1, found ${h1s.length}`);
  if (h1s[0] && !stripTags(h1s[0])) fail(`${page.file}: H1 is empty`);

  const jsonScripts = [...head.matchAll(/<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map((match) => match[1]);
  if (!jsonScripts.length && !legalPages.has(page.key)) fail(`${page.file}: missing JSON-LD`);
  const jsonTypes = [];
  const graphNodes = [];
  for (const jsonText of jsonScripts) {
    try {
      const parsed = JSON.parse(jsonText);
      const graph = parsed["@graph"] || [parsed];
      graph.forEach((node) => {
        graphNodes.push(node);
        [].concat(node["@type"]).forEach((type) => jsonTypes.push(type));
      });
    } catch (error) {
      fail(`${page.file}: invalid JSON-LD (${error.message})`);
    }
  }
  const businessTypes = ["LocalBusiness", "HomeAndConstructionBusiness"];
  const business = graphNodes.find((node) => [].concat(node["@type"]).some((type) => businessTypes.includes(type)));
  if (legalPages.has(page.key)) {
    // Legal notice page: its content is maintained separately and carries no schema.
  } else {
    if (!business) fail(`${page.file}: missing LocalBusiness / HomeAndConstructionBusiness schema`);
    else {
      for (const field of ["name", "url", "telephone", "email", "description", "areaServed"]) {
        const value = business[field];
        if (!value || (Array.isArray(value) && !value.length)) fail(`${page.file}: business schema missing ${field}`);
      }
      if (business.url !== `${site}/`) fail(`${page.file}: business schema url must be the site root`);
      if (business.address) fail(`${page.file}: business schema must not contain an address (none is published)`);
    }
    for (const node of graphNodes) {
      // schema.org: inLanguage is not a property of Service (validator error); the page
      // language is already given by <html lang> and hreflang.
      if (node["@type"] === "Service" && "inLanguage" in node) fail(`${page.file}: Service must not carry inLanguage`);
    }
  }
  if (page.key === "home") {
    if (!jsonTypes.includes("WebSite")) fail(`${page.file}: homepage missing WebSite schema`);
  } else if (!legalPages.has(page.key)) {
    if (!jsonTypes.includes("Service")) fail(`${page.file}: service page missing Service schema`);
    if (!jsonTypes.includes("BreadcrumbList")) fail(`${page.file}: service page missing BreadcrumbList schema`);
    if (/<details\b[^>]*class=["'][^"']*faq/i.test(body) && !jsonTypes.includes("FAQPage")) {
      fail(`${page.file}: visible FAQ exists but FAQPage schema is missing`);
    }
  }
  // Every FAQ entry in the structured data must be visible on the page in the page language.
  const visibleText = normalizeText(
    stripTags(body.replace(/<span data-lang-panel="([a-z-]+)"[^>]*>[\s\S]*?<\/span>/gi, (span, lang) => (lang === page.lang ? span : " ")))
  );
  for (const node of graphNodes.filter((item) => item["@type"] === "FAQPage")) {
    for (const question of node.mainEntity || []) {
      if (!visibleText.includes(normalizeText(question.name || ""))) fail(`${page.file}: FAQ schema question not visible: ${question.name}`);
      const answer = normalizeText(question.acceptedAnswer?.text || "");
      if (!answer || !visibleText.includes(answer)) fail(`${page.file}: FAQ schema answer not visible for: ${question.name}`);
    }
  }

  for (const link of tags(html, /<a\b[^>]*href=["'][^"']*["'][^>]*>/gi)) {
    const href = attr(link, "href");
    if (!href || href === "#") fail(`${page.file}: empty or bare hash link`);
    const target = internalFileForHref(page.file, href);
    if (target && !fs.existsSync(path.join(root, target))) fail(`${page.file}: broken internal href ${href} -> ${target}`);
  }

  for (const image of tags(html, /<img\b[^>]*>/gi)) {
    const isDecorative = attr(image, "aria-hidden") === "true";
    const hasAltAttribute = /\salt=["']/.test(image);
    if (!hasAltAttribute && !isDecorative) fail(`${page.file}: image missing alt attribute`);
    const src = attr(image, "src");
    const target = internalFileForHref(page.file, src);
    if (target && !fs.existsSync(path.join(root, target))) fail(`${page.file}: missing local image ${src} -> ${target}`);
    for (const candidate of attr(image, "srcset").split(",").map((entry) => entry.trim().split(/\s+/)[0]).filter(Boolean)) {
      const candidateFile = internalFileForHref(page.file, candidate);
      if (candidateFile && !fs.existsSync(path.join(root, candidateFile))) fail(`${page.file}: missing srcset image ${candidate}`);
    }
  }
}

for (const [label, seen] of [["title", seenTitles], ["meta description", seenDescriptions]]) {
  for (const [value, files] of seen) if (files.length > 1) fail(`duplicate ${label} "${value.slice(0, 60)}" on ${files.join(", ")}`);
}
for (const [url, alternates] of alternatesByUrl) {
  for (const [lang, target] of Object.entries(alternates)) {
    if (lang === "x-default") continue;
    const back = alternatesByUrl.get(target);
    if (!back) fail(`${url}: hreflang ${lang} points to unknown page ${target}`);
    else if (!Object.values(back).includes(url)) fail(`${url}: hreflang ${lang} -> ${target} is not reciprocal`);
  }
}

const sitemap = read("sitemap.xml");
if (!sitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>')) fail("sitemap.xml: missing XML declaration");
{
  const stack = [];
  const allowed = new Set(["urlset", "url", "loc", "lastmod", "changefreq", "priority"]);
  for (const match of sitemap.replace(/^<\?xml[^>]*\?>/, "").matchAll(/<(\/?)([a-zA-Z]+)[^>]*?(\/?)>/g)) {
    const [, closing, name, selfClosing] = match;
    if (!allowed.has(name)) fail(`sitemap.xml: unexpected element <${name}>`);
    if (selfClosing) continue;
    if (!closing) stack.push(name);
    else if (stack.pop() !== name) fail(`sitemap.xml: mismatched closing tag </${name}>`);
  }
  if (stack.length) fail(`sitemap.xml: unclosed elements ${stack.join(", ")}`);
  if (/&(?!amp;|lt;|gt;|quot;|apos;)/.test(sitemap)) fail("sitemap.xml: unescaped ampersand");
  for (const match of sitemap.matchAll(/<lastmod>(.*?)<\/lastmod>/g)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(match[1])) fail(`sitemap.xml: invalid lastmod ${match[1]}`);
  }
  if ((sitemap.match(/<url>/g) || []).length !== (sitemap.match(/<loc>/g) || []).length) fail("sitemap.xml: every <url> needs exactly one <loc>");
}
const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
const expectedUrls = pages.map((page) => page.url);
const duplicateUrls = sitemapUrls.filter((url, index) => sitemapUrls.indexOf(url) !== index);
if (duplicateUrls.length) fail(`sitemap.xml: duplicate URLs: ${duplicateUrls.join(", ")}`);
for (const expected of expectedUrls) {
  if (!sitemapUrls.includes(expected)) fail(`sitemap.xml: missing ${expected}`);
}
for (const url of sitemapUrls) {
  if (!expectedUrls.includes(url)) fail(`sitemap.xml: unexpected ${url}`);
}

// ---------------------------------------------------------------------------------------
// Regression guards for the no-JS / broken-JS, reveal, language-label, privacy-link and
// 404 fixes. Every page file (indexable pages, legal pages and 404.html) is checked.
// ---------------------------------------------------------------------------------------
const htmlFiles = [
  ...fs.readdirSync(root).filter((name) => name.endsWith(".html")),
  ...fs.readdirSync(path.join(root, "hu")).filter((name) => name.endsWith(".html")).map((name) => `hu/${name}`),
].sort();
const scriptJs = read("script.js");
const baseCss = read("styles-base.css");
const mainCss = read("styles.css");
const langOf = (html) => attr(html.match(/<html[^>]*>/i)?.[0] || "", "lang");

// Minimal CSS rule parser (prelude + body + enclosing at-rules), comments stripped.
const cssRules = (css) => {
  const rules = [];
  const stack = [];
  let prelude = "";
  for (let index = 0; index < css.length; index += 1) {
    const char = css[index];
    if (char === "/" && css[index + 1] === "*") {
      index = css.indexOf("*/", index + 2) + 1;
      continue;
    }
    if (char === "{") {
      stack.push({ prelude: prelude.trim(), start: index + 1 });
      prelude = "";
    } else if (char === "}") {
      const block = stack.pop();
      if (block) rules.push({ prelude: block.prelude, body: css.slice(block.start, index), parents: stack.map((item) => item.prelude) });
      prelude = "";
    } else if (char === ";" && !stack.length) {
      prelude = "";
    } else {
      prelude += char;
    }
  }
  return rules;
};

// 1) Scroll reveal must never leave content invisible without JS or if script.js fails:
// [data-reveal] is hidden only under html.sps-reveal, which an inline <head> bootstrap sets
// and removes again if script.js fails to load, throws before the reveal logic starts, or
// the reveal logic has not started within 4s.
for (const file of htmlFiles) {
  const html = read(file);
  if (!/<[^>]*\sdata-reveal(?=[\s>=\/])/i.test(html)) continue;
  const head = html.match(/<head[\s\S]*?<\/head>/i)?.[0] || "";
  const scripts = [...head.matchAll(/<script>([\s\S]*?)<\/script>/gi)];
  const bootstrap = scripts.find((match) => match[1].includes('"sps-reveal"'));
  if (!bootstrap) {
    fail(`${file}: uses data-reveal but the sps-reveal bootstrap is missing from <head>`);
    continue;
  }
  for (const needle of ["sps-reveal-ready", "setTimeout(off,4000)", 'addEventListener("error"', "e.filename"]) {
    if (!bootstrap[1].includes(needle)) fail(`${file}: sps-reveal bootstrap is incomplete (missing ${needle})`);
  }
  const firstStylesheet = head.search(/<link\s+rel=["']stylesheet["']/i);
  if (firstStylesheet >= 0 && bootstrap.index > firstStylesheet) fail(`${file}: sps-reveal bootstrap must come before the stylesheet`);
}
if (/(^|[}\s])\[data-reveal\]\s*\{[^}]*opacity:\s*0[;\s}]/.test(baseCss)) fail("styles-base.css: [data-reveal] must not be hidden unconditionally (use html.sps-reveal)");
if (!/html\.sps-reveal \[data-reveal\]:not\(\.visible\)\s*\{[^}]*opacity:\s*0/.test(baseCss)) fail("styles-base.css: missing html.sps-reveal [data-reveal]:not(.visible) hiding rule");
for (const css of [["styles.css", mainCss], ["styles-base.css", baseCss]]) {
  for (const rule of cssRules(css[1])) {
    if (/\[data-reveal\]/.test(rule.prelude) && !/sps-reveal/.test(rule.prelude) && /opacity:\s*0[;\s]/.test(rule.body) && !rule.parents.some((parent) => /prefers-reduced-motion/.test(parent))) {
      fail(`${css[0]}: rule "${rule.prelude}" hides [data-reveal] outside html.sps-reveal`);
    }
  }
}
{
  const revealInits = (scriptJs.match(/querySelectorAll\("\[data-reveal\]"\)/g) || []).length;
  const readyMarks = (scriptJs.match(/classList\.add\("sps-reveal-ready"\)/g) || []).length;
  if (!revealInits || readyMarks < revealInits) fail("script.js: every reveal initialiser must add sps-reveal-ready");
}

// 2) Blocks taller than the viewport (contact form, galleries on a landscape phone) never
// reach a plain IntersectionObserver threshold, so the reveal logic needs the scroll sweep.
{
  const start = scriptJs.indexOf("const initStandaloneReveals = () => {");
  const body = start >= 0 ? scriptJs.slice(start, scriptJs.indexOf("\n  };\n", start)) : "";
  if (!body) fail("script.js: initStandaloneReveals not found");
  else {
    for (const needle of [
      'addEventListener("scroll", requestRevealSweep',
      'addEventListener("resize", requestRevealSweep',
      'addEventListener("orientationchange", requestRevealSweep',
      "Math.min(rect.height, viewportHeight)",
      "rect.bottom <= 0",
    ]) {
      if (!body.includes(needle)) fail(`script.js: reveal sweep for tall blocks is missing (${needle})`);
    }
  }
}

// 3) Header navigation fallback (no JS / script.js failed): the plain link list must exist,
// and script.js must still set the marker that switches the fallback off.
{
  const prefix = 'html:not(.sps-reveal) .header[data-nav-enhanced="true"]:not([data-nav-events-bound])';
  const rules = cssRules(mainCss);
  const find = (selector) => rules.filter((rule) => rule.prelude.split(",").map((item) => item.trim()).includes(selector));
  const navRule = find(`${prefix} .nav`)[0];
  if (!navRule) fail("styles.css: header navigation fallback rule is missing");
  else for (const declaration of ["position: static", "display: flex", "visibility: visible", "pointer-events: auto", "opacity: 1"]) {
    if (!navRule.body.includes(declaration)) fail(`styles.css: header navigation fallback must set ${declaration}`);
  }
  for (const control of [".nav-toggle", ".nav-dropdown-toggle", ".mobile-nav-chrome", ".nav-mobile-language", ".nav-mobile-tools"]) {
    if (!find(`${prefix} ${control}`).some((rule) => /display:\s*none/.test(rule.body))) fail(`styles.css: navigation fallback must hide the JS-only ${control}`);
  }
  if (!find(`${prefix} .nav-dropdown-menu`).some((rule) => /display:\s*contents/.test(rule.body))) fail("styles.css: navigation fallback must flatten the services dropdown");
  if (!scriptJs.includes('header.dataset.navEventsBound = "true"')) fail("script.js: enhanceHeaderNavigation must mark the header with data-nav-events-bound");
}

// 3b) Mobile/tablet navigation (<= 1120px): the closed dropdown must never be invisible but
// tappable. Only the open state (.nav-open / .open) or the no-JS fallback may make it visible.
for (const rule of cssRules(mainCss)) {
  if (!rule.parents.some((parent) => /@media\s*\(max-width:\s*1120px\)/.test(parent))) continue;
  for (const selector of rule.prelude.split(",").map((item) => item.trim())) {
    if (!/\.nav-dropdown-menu$/.test(selector) || /\.nav-open|\.open\b|html:not\(\.sps-reveal\)/.test(selector)) continue;
    if (/visibility:\s*visible/.test(rule.body) || /pointer-events:\s*auto/.test(rule.body)) {
      fail(`styles.css: closed mobile dropdown "${selector}" must not set visibility: visible / pointer-events: auto`);
    }
  }
}

// 4) Every page links to the privacy notice in its footer (except the notice itself).
{
  const privacyFile = "hu/adatkezelesi-tajekoztato.html";
  for (const file of htmlFiles) {
    if (file === privacyFile) continue;
    const html = read(file);
    const footer = html.match(/<footer\b[\s\S]*?<\/footer>/i)?.[0] || "";
    const linked = tags(footer, /<a\b[^>]*href=["'][^"']*["'][^>]*>/gi).some((tag) => internalFileForHref(file, attr(tag, "href")) === privacyFile);
    if (!linked) fail(`${file}: footer must link to the privacy notice (${privacyFile})`);
  }
}

// 5-7) Labels in the page language: no German/English leftovers on Hungarian pages, no
// Hungarian phone labels on German pages, no English aria-labels or screen-reader texts.
{
  const phoneLabels = {
    de: ["+36 20 667 1832", "Telefonnummer kopieren", "Jetzt anrufen"],
    hu: ["+36 20 667 1832", "Telefonszám másolása", "Hívás indítása"],
  };
  const englishLeftovers = [
    /aria-label="(Primary navigation|Main navigation|Service highlights|[^"]* highlights|Illustrative [^"]*|[^"]*homepage)"/,
    /class="sr-only">Menu</,
    /<span>Photos?<\/span>/,
  ];
  for (const file of htmlFiles.filter((name) => name !== "404.html")) {
    const html = read(file);
    const lang = langOf(html);
    for (const pattern of englishLeftovers) {
      const match = html.match(pattern);
      if (match) fail(`${file}: English leftover: ${match[0]}`);
    }
    if (lang === "hu") {
      const match = html.match(/<span>Fotos<\/span>/);
      if (match) fail(`${file}: German label on a Hungarian page: ${match[0]}`);
    }
    for (const match of html.matchAll(/<a\b[^>]*\sdata-phone-label(?:=["'][^"']*["'])?[^>]*>([^<]*)<\/a>/gi)) {
      const text = match[1].trim();
      if (!phoneLabels[lang]?.includes(text)) fail(`${file}: phone button label "${text}" is not in the page language (${lang})`);
    }
  }
  if (/class="sr-only">Menu</.test(scriptJs)) fail("script.js: the menu button screen-reader text must come from the menuLabel translation");
}

// 8) 404 page: GitHub Pages serves /404.html for every missing URL (also under /hu/). It must
// exist, stay out of the index and the sitemap, use root-absolute paths only, and work
// without JavaScript (no script.js, no data-reveal).
{
  const notFoundFile = "404.html";
  if (!fs.existsSync(path.join(root, notFoundFile))) fail(`${notFoundFile}: file missing`);
  else {
    const html = read(notFoundFile);
    const head = html.match(/<head[\s\S]*?<\/head>/i)?.[0] || "";
    const robotsTags = tags(head, /<meta\s+name=["']robots["'][^>]*>/gi);
    if (robotsTags.length !== 1 || !/\bnoindex\b/i.test(attr(robotsTags[0] || "", "content"))) fail(`${notFoundFile}: robots meta must be noindex`);
    if (/<link\s+rel=["']canonical["']/i.test(head)) fail(`${notFoundFile}: must not carry a canonical`);
    if (/<link\s+rel=["']alternate["'][^>]*hreflang/i.test(head)) fail(`${notFoundFile}: must not carry hreflang alternates`);
    if (/<script\b[^>]*\ssrc=["'][^"']*script\.js/i.test(html)) fail(`${notFoundFile}: must not load script.js`);
    if (/\sdata-reveal(?=[\s>=\/])/.test(html)) fail(`${notFoundFile}: must not use data-reveal`);
    const h1Count = tags(html, /<h1\b[\s\S]*?<\/h1>/gi).length;
    if (h1Count !== 1) fail(`${notFoundFile}: expected exactly one H1, found ${h1Count}`);
    for (const tag of tags(html, /<(?:a|link|script|img)\b[^>]*(?:href|src)=["'][^"']*["'][^>]*>/gi)) {
      const value = attr(tag, "href") || attr(tag, "src");
      if (/^(https?:|tel:|mailto:|#)/i.test(value)) continue;
      if (!value.startsWith("/")) fail(`${notFoundFile}: path must be root-absolute: ${value}`);
      const target = value.split("#")[0].split("?")[0];
      const file = target.endsWith("/") ? `${target.slice(1)}index.html` : target.slice(1);
      if (!fs.existsSync(path.join(root, file))) fail(`${notFoundFile}: broken link ${value}`);
    }
  }
  if (sitemapUrls.some((url) => /\/404(\.html)?$/.test(url))) fail("sitemap.xml: 404 page must not be listed");
}

// Language separation (docs/nyelvek-szetvalasztasa-terv.md): a page carries only its own
// language – no other-language data-lang-panel, data-text-* or data-aria-* – and offers a
// no-JS link (.lang-fallback) to its paired page, placed right before the script-only
// language button. og:locale names the page language on every page.
{
  for (const page of pages) {
    const html = read(page.file);
    const ogLocale = attr(html.match(/<meta\s+property=["']og:locale["'][^>]*>/i)?.[0] || "", "content");
    if (ogLocale !== { de: "de_DE", hu: "hu_HU" }[page.lang]) fail(`${page.file}: og:locale must be ${page.lang === "de" ? "de_DE" : "hu_HU"}, found "${ogLocale}"`);
    const other = page.lang === "hu" ? "de" : "hu";
    const panels = (html.match(new RegExp(`data-lang-panel=["']${other}["']`, "g")) || []).length;
    if (panels) fail(`${page.file}: ${panels} other-language (${other}) data-lang-panel element(s) left`);
    const attrs = (html.match(new RegExp(`\\sdata-(?:text|aria)-${other}=`, "g")) || []).length;
    if (attrs) fail(`${page.file}: ${attrs} other-language data-text-${other} / data-aria-${other} attribute(s) left`);
    // A page without a translation (the privacy notice) links to the other-language homepage.
    const pair = routes[page.key][other] || routes.home[other];
    const fallbackLinks = tags(html, /<a\b[^>]*class=["'][^"']*\blang-fallback\b[^"']*["'][^>]*>/gi);
    if (fallbackLinks.length !== 1) fail(`${page.file}: expected exactly one no-JS language link (.lang-fallback), found ${fallbackLinks.length}`);
    else {
      const rawTarget = internalFileForHref(page.file, attr(fallbackLinks[0], "href")) || "";
      const target = ["", ".", "./"].includes(rawTarget) ? "index.html" : rawTarget.endsWith("/") ? `${rawTarget}index.html` : rawTarget;
      const pairFile = pair === "/" ? "index.html" : pair === "/hu/" ? "hu/index.html" : pair.replace(/^\//, "");
      if (target !== pairFile) fail(`${page.file}: no-JS language link must point to ${pairFile}, points to ${target}`);
      if (attr(fallbackLinks[0], "hreflang") !== other) fail(`${page.file}: no-JS language link must carry hreflang="${other}"`);
      if (attr(fallbackLinks[0], "lang") !== other) fail(`${page.file}: no-JS language link must carry lang="${other}"`);
      const after = html.slice(html.indexOf(fallbackLinks[0]) + fallbackLinks[0].length);
      if (!/^[^<]*<\/a>\s*(<button class="lang" id="langBtn"|<div class="language-selector")/.test(after)) fail(`${page.file}: the no-JS language link must stand right before #langBtn / .language-selector`);
    }
  }
  // The JS must not rebuild other-language texts on separated pages.
  if (!/const setPageLanguageText = /.test(scriptJs)) fail("script.js: setPageLanguageText helper missing (JS-built links would get both languages)");
  if (/dataset\.textHu = [^;]+;\s*\n\s*[a-z]+\.dataset\.textDe = /i.test(scriptJs)) fail("script.js: a JS-built element still gets both data-text-hu and data-text-de");
  if (!/\.filter\(\(\[lang\]\) => lang === currentLang\(\)/.test(scriptJs)) fail("script.js: the paint hint must be rendered in the current language only");
  if (!/hasAlternative/.test(scriptJs)) fail("script.js: applyPageLanguage must never hide a single own-language panel");
  if (!/html:not\(\.sps-reveal\)[^{]*\.lang-fallback ~ #langBtn/.test(mainCss)) fail("styles.css: the language button must be hidden only behind a .lang-fallback link in the fallback view");
}

// Image galleries (docs/kepgaleriak-terv.md): images that do not fit a Sopron / Central
// European property-care business were removed for good; every image the galleries use must
// exist; the counters on the homepage cards must match the galleries; gallery headings,
// phase labels and location tags must not promise one real job in Sopron.
{
  const removedImages = [
    "airbnb-bedroom", "courtyard-garden-2", "finished-room-1", "finished-room-2", "gallery-airbnb-after-4",
    "gallery-drywall-after-1", "gallery-drywall-process-3", "gallery-drywall-process-5", "gallery-handyman-before-2",
    "gallery-office-before-2", "garden-maintenance-hero-garden", "garden-maintenance-residential-hedge", "office-before-touchup-matched",
  ];
  const sources = [...htmlFiles.map((file) => [file, read(file)]), ["script.js", scriptJs], ["styles.css", mainCss], ["styles-base.css", baseCss]];
  for (const name of removedImages) {
    for (const [file, text] of sources) {
      if (text.includes(`assets/${name}.`) || text.includes(`assets/${name}-`)) fail(`${file}: references removed image assets/${name}`);
    }
    if (fs.existsSync(path.join(root, "assets", `${name}.jpg`))) fail(`assets/${name}.jpg: removed image file is still present`);
  }
  for (const match of scriptJs.matchAll(/"(assets\/[^"?]+\.(?:jpg|webp))"/g)) {
    if (!fs.existsSync(path.join(root, match[1]))) fail(`script.js: missing image ${match[1]}`);
  }

  // Gallery data from script.js: services[] and projects[] (projects may reuse services[n].photos).
  const block = (start, end) => scriptJs.slice(scriptJs.indexOf(start), scriptJs.indexOf(end, scriptJs.indexOf(start)));
  const entries = (text) => text.split(/\n    \{\n      key: "/).slice(1);
  const photoStats = (text) => ({
    photos: (text.match(/\["assets\/[^"]+", "(?:before|process|after)"/g) || []).length,
    process: (text.match(/\["assets\/[^"]+", "process"/g) || []).length,
  });
  const services = entries(block("const services = [", "\n  ];")).map(photoStats);
  const projects = entries(block("const projects = [", "const phaseCounts")).map((entry) => {
    const reuse = entry.match(/photos: services\[(\d)\]\.photos/);
    return reuse ? services[Number(reuse[1])] : photoStats(entry);
  });
  if (services.length !== 4 || projects.length !== 6) fail(`script.js: expected 4 service and 6 project galleries, found ${services.length} / ${projects.length}`);
  for (const [i, gallery] of [...services, ...projects].entries()) {
    if (gallery.photos < 8) fail(`script.js: gallery ${i} has only ${gallery.photos} photos (minimum 8)`);
  }
  for (const [file, labels] of [["index.html", { count: (n) => `Galerie mit ${n} Fotos`, photos: "Fotos", process: "Arbeitsschritt" }], ["hu/index.html", { count: (n) => `${n} képes galéria`, photos: "fotó", process: "Munkafázis" }]]) {
    const html = read(file);
    for (const card of html.split('<article class="video-card').slice(1)) {
      const index = Number(card.match(/data-project-gallery="(\d)"/)?.[1]);
      const shown = card.match(/<span class="video-type">([^<]*)<\/span>/)?.[1];
      if (shown !== labels.count(projects[index]?.photos)) fail(`${file}: gallery card ${index} says "${shown}", the gallery has ${projects[index]?.photos} photos`);
    }
    for (const card of html.split('<article class="project project-card').slice(1)) {
      const index = Number(card.match(/data-project="(\d)"/)?.[1]);
      const photos = card.match(new RegExp(`<b>(\\d+)</b><small>${labels.photos}</small>`))?.[1];
      const process = card.match(new RegExp(`<b>(\\d+)</b><small>${labels.process}</small>`))?.[1];
      if (Number(photos) !== projects[index]?.photos || Number(process) !== projects[index]?.process) {
        fail(`${file}: project card ${index} shows ${photos} photos / ${process} steps, the gallery has ${projects[index]?.photos} / ${projects[index]?.process}`);
      }
      for (const tag of card.match(/<div class="case-topline">[\s\S]*?<\/div>/)?.[0].match(/<span>[^<]*<\/span>/g) || []) {
        if (/Sopron/i.test(tag)) fail(`${file}: project card ${index} location tag still names Sopron: ${tag}`);
      }
    }
    for (const stale of ["<span>Vorher</span><span>Arbeitsschritt</span><span>Fertig</span>", "<span>Előtte</span><span>Munkafolyamat</span><span>Kész állapot</span>", "ausschließlich für diese Leistung zusammengestellt", "csak ehhez a munkatípushoz válogatva"]) {
      if (html.includes(stale)) fail(`${file}: outdated gallery wording: ${stale}`);
    }
  }
  if (/"Visueller Arbeitsablauf"|"Képes munkafolyamat"/.test(scriptJs)) fail("script.js: the gallery heading must be the gallery-specific galleryTitle");
  if (!/before: \{ hu: "Kiindulás", de: "Ausgangslage" \}/.test(scriptJs) || !/after: \{ hu: "Eredmény", de: "Ergebnis" \}/.test(scriptJs)) fail("script.js: phase labels must be Ausgangslage / Arbeitsschritt / Ergebnis (Kiindulás / Munkafázis / Eredmény)");
  for (const match of scriptJs.matchAll(/location: \{ hu: "([^"]*)", de: "([^"]*)" \}/g)) {
    if (/Sopron/i.test(match[1] + match[2])) fail(`script.js: project location still names Sopron: ${match[0]}`);
  }
  if ((scriptJs.match(/galleryTitle: /g) || []).length < 10) fail("script.js: every service and project gallery needs a galleryTitle");
}

// Later fixes (docs/hibajavitasok-terv.md): class names are code, not text. The phase row
// of the project cards lost its styling when "phases" was translated to "Phasen".
for (const file of ["index.html", "hu/index.html"]) {
  const html = read(file);
  if (/class="[^"]*\bPhasen\b/.test(html)) fail(`${file}: translated class name "Phasen" (must be "phases")`);
  const cards = html.split('<article class="project project-card').slice(1);
  const rows = cards.filter((card) => /<div class="phases">\s*<span>/.test(card.slice(0, card.indexOf("</article>")))).length;
  if (cards.length !== 6 || rows !== 6) fail(`${file}: every project card needs a <div class="phases"> phase row (${rows} of ${cards.length})`);
}
// Service-page hero image fills its frame (no empty band above the panel on wide screens).
if (!/\.service-hero-visual \{\n {2}display: flex;\n {2}flex-direction: column;\n\}/.test(mainCss) || !/\.service-hero-visual > img \{\n {2}flex: 1 1 auto;\n {2}height: auto;/.test(mainCss)) {
  fail("styles.css: the service hero image must fill its frame (column flex, image flex: 1 1 auto)");
}

// Deploy file list: every root-level .html page must be copied by the Pages workflow
// (a page missing from the explicit cp list is silently not deployed), and hu/ as a whole.
{
  const workflow = read(".github/workflows/pages.yml");
  for (const file of htmlFiles.filter((name) => !name.includes("/"))) {
    if (!new RegExp(`^\\s+${file.replace(/\./g, "\\.")} \\\\$`, "m").test(workflow)) fail(`.github/workflows/pages.yml: ${file} is missing from the cp file list`);
  }
  if (!/cp -R hu _site\/hu/.test(workflow)) fail(".github/workflows/pages.yml: hu/ is not copied");
}

// Seasonal snowfall (script.js, initSeasonalSnow): the layer is fixed, neither the layer
// nor any flake or glint takes a click or a touch, only transform/opacity are animated
// (no filter), a hidden tab pauses flakes and glints, and it is hidden for
// prefers-reduced-motion. The 404 page does not load script.js.
{
  const css = read("styles.css");
  const rule = (selector) => css.match(new RegExp(`\\n${selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} \\{([^}]*)\\}`))?.[1] || "";
  const layer = rule(".sps-snow");
  if (!/position: fixed;/.test(layer) || !/pointer-events: none;/.test(layer)) fail("styles.css: the .sps-snow layer must be position: fixed with pointer-events: none");
  for (const selector of [".sps-snow-flake", ".sps-snow-glint"]) {
    if (!/pointer-events: none;/.test(rule(selector))) fail(`styles.css: ${selector} must not take pointer events`);
  }
  for (const name of ["sps-snow-path-1", "sps-snow-path-2", "sps-snow-path-3"]) {
    const frames = css.match(new RegExp(`@keyframes ${name} \\{([\\s\\S]*?)\\n\\}`))?.[1] || "";
    if (!frames || /(?:^|[\s{;])(?!transform)[a-z-]+:/.test(frames.replace(/transform:/g, ""))) fail(`styles.css: @keyframes ${name} must animate transform only`);
  }
  const glintFrames = css.match(/@keyframes sps-snow-glint \{([\s\S]*?)\n\}/)?.[1] || "";
  if (!glintFrames || /(?:^|[\s{;])(?!transform|opacity)[a-z-]+:/.test(glintFrames.replace(/(?:transform|opacity):/g, ""))) fail("styles.css: @keyframes sps-snow-glint must animate transform and opacity only");
  for (const [, name, frames] of css.matchAll(/@keyframes (sps-snow[\w-]*) \{([\s\S]*?)\n\}/g)) {
    if (/filter/.test(frames)) fail(`styles.css: @keyframes ${name} must not animate a filter`);
  }
  if (!/\.sps-snow-paused \.sps-snow-flake,\s*\.sps-snow-paused \.sps-snow-glint \{\s*animation-play-state: paused;/.test(css)) fail("styles.css: a hidden tab (.sps-snow-paused) must pause flakes and glints");
  if (!/@media \(prefers-reduced-motion: reduce\) \{\s*\.sps-snow \{\s*display: none;/.test(css)) fail("styles.css: hide the snowfall for prefers-reduced-motion");
  if (/<script[^>]*\ssrc="[^"]*script\.js/.test(read("404.html"))) fail("404.html: must not load script.js (no snowfall there)");
}

const robots = read("robots.txt");
if (!/Sitemap:\s*https:\/\/sopronpropertyservices\.hu\/sitemap\.xml/i.test(robots)) fail("robots.txt: missing sitemap directive");
if (/Disallow:\s*\/hu/i.test(robots)) fail("robots.txt: /hu is blocked");

if (errors.length) {
  console.error(`SEO audit failed with ${errors.length} issue(s):`);
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log(`SEO audit passed for ${pages.length} indexable pages.`);
