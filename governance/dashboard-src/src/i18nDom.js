// Page-wide language switch. Most screens were written with English text directly in the components, so the
// EN / हिन्दी / ಕನ್ನಡ buttons used to change only the few labels in i18n.js. This layer translates every visible
// text node and the placeholder, title and aria-label attributes on the whole page, and keeps doing so as React
// re-renders. Switching back to English restores the original text. Hindi and Kannada are first drafts for review.
// Text inside code, pre, .mono and [data-no-i18n] is left alone (file names, IDs, hashes, commands).
import { DICT, PATTERNS } from "./i18nDict.js";

const ATTRS = ["placeholder", "title", "aria-label"];
const SKIP = "code,pre,script,style,textarea,.mono,[data-no-i18n]";
const LI = { hi: 0, kn: 1 };

let lang = "en";
let observer = null;
const origText = new WeakMap(); // text node -> English it last held
const shownText = new WeakMap(); // text node -> what we wrote
const origAttr = new WeakMap(); // element -> { attr: English }

const norm = s => s.replace(/\s+/g, " ").trim();

export function translate(en, target = lang) {
  const i = LI[target];
  if (i === undefined) return null;
  const key = norm(en);
  if (!key) return null;
  const hit = DICT[key];
  if (hit) return hit[i];
  for (const [re, fn] of PATTERNS) {
    const m = key.match(re);
    if (m) return fn(m, target);
  }
  return null;
}

function keepSpaces(original, core) {
  const lead = original.match(/^\s*/)[0], trail = original.match(/\s*$/)[0];
  return lead + core + trail;
}

function doText(node) {
  const p = node.parentElement;
  if (!p || p.closest(SKIP)) return;
  const cur = node.nodeValue;
  if (shownText.get(node) === cur) return; // our own write
  origText.set(node, cur);
  if (lang === "en") return;
  const t = translate(cur);
  if (t != null) {
    const out = keepSpaces(cur, t);
    shownText.set(node, out);
    node.nodeValue = out;
  }
}

function doAttrs(el) {
  if (el.closest(SKIP)) return;
  let saved = origAttr.get(el);
  for (const a of ATTRS) {
    if (!el.hasAttribute(a)) continue;
    const cur = el.getAttribute(a);
    if (!saved) { saved = {}; origAttr.set(el, saved); }
    if (saved[a + ":shown"] === cur) continue;
    saved[a] = cur;
    if (lang === "en") continue;
    const t = translate(cur);
    if (t != null) { saved[a + ":shown"] = t; el.setAttribute(a, t); }
  }
}

function walk(root) {
  if (root.nodeType === 3) { doText(root); return; }
  if (root.nodeType !== 1) return;
  doAttrs(root);
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let n;
  while ((n = tw.nextNode())) { if (n.nodeType === 3) doText(n); else doAttrs(n); }
}

function restoreAll() {
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let n;
  while ((n = tw.nextNode())) {
    if (n.nodeType === 3) {
      const o = origText.get(n);
      if (o != null && shownText.get(n) === n.nodeValue) { n.nodeValue = o; shownText.delete(n); }
    } else {
      const saved = origAttr.get(n);
      if (!saved) continue;
      for (const a of ATTRS) {
        if (saved[a] != null && saved[a + ":shown"] === n.getAttribute(a)) { n.setAttribute(a, saved[a]); delete saved[a + ":shown"]; }
      }
    }
  }
}

export function applyDomLanguage(next) {
  const target = LI[next] === undefined ? "en" : next;
  if (target === lang && observer) return;
  restoreAll();
  lang = target;
  if (!observer) {
    observer = new MutationObserver(muts => {
      for (const m of muts) {
        if (m.type === "characterData") doText(m.target);
        else if (m.type === "attributes") doAttrs(m.target);
        else m.addedNodes.forEach(walk);
      }
    });
    observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  walk(document.body);
}
