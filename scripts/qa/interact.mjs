// Interaction + overflow QA over the Chrome DevTools Protocol.
// Usage: node scripts/qa/interact.mjs [baseUrl] [outDir]
// Needs Chrome. Set CHROME_PATH if it is not in the default Windows location.
import { spawn } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const base = process.argv[2] ?? "http://localhost:3123";
const out = process.argv[3] ?? "qa-output";
mkdirSync(out, { recursive: true });
// Start from a fresh browser profile: the checks expect a first visit (no stored cookie consent).
rmSync(join(out, "cdp-profile"), { recursive: true, force: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const chrome = spawn(process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe", [
  "--headless=new",
  "--disable-gpu",
  "--no-first-run",
  "--hide-scrollbars",
  "--remote-debugging-port=9333",
  `--user-data-dir=${join(out, "cdp-profile")}`,
  "about:blank",
]);

let wsUrl;
for (let i = 0; i < 50 && !wsUrl; i++) {
  await sleep(300);
  try {
    const targets = await (await fetch("http://127.0.0.1:9333/json/list")).json();
    wsUrl = targets.find((t) => t.type === "page")?.webSocketDebuggerUrl;
  } catch {}
}
if (!wsUrl) throw new Error("Chrome DevTools endpoint not available");

const ws = new WebSocket(wsUrl);
await new Promise((r) => (ws.onopen = r));
let nextId = 0;
const pending = new Map();
const listeners = new Set();
ws.onmessage = (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  } else for (const l of listeners) l(msg);
};
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = ++nextId;
    pending.set(id, (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result)));
    ws.send(JSON.stringify({ id, method, params }));
  });
const waitEvent = (name, timeout = 20000) =>
  new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      listeners.delete(l);
      reject(new Error(`timeout waiting for ${name}`));
    }, timeout);
    const l = (m) => {
      if (m.method === name) {
        clearTimeout(timer);
        listeners.delete(l);
        resolve(m.params);
      }
    };
    listeners.add(l);
  });
const evaluate = async (expression) => {
  const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(`${r.exceptionDetails.text} ${r.exceptionDetails.exception?.description ?? ""}`);
  return r.result.value;
};
const navigate = async (path) => {
  const loaded = waitEvent("Page.loadEventFired");
  await send("Page.navigate", { url: base + path });
  await loaded;
  await sleep(450); // hydration
};
const viewport = (width, height, mobile) =>
  send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile });
const key = async (k, code = k, keyCode) => {
  const vk = keyCode ?? { Enter: 13, Escape: 27, ArrowRight: 39, ArrowLeft: 37, ArrowDown: 40, ArrowUp: 38, Home: 36, End: 35, Tab: 9 }[k];
  const text = k === "Enter" ? { text: "\r", unmodifiedText: "\r" } : {};
  await send("Input.dispatchKeyEvent", { type: "keyDown", key: k, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk, ...text });
  await send("Input.dispatchKeyEvent", { type: "keyUp", key: k, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk });
  await sleep(150);
};
const shot = async (name, height = 900) => {
  const { data } = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: 1280, height, scale: 1 } });
  writeFileSync(join(out, `${name}.png`), Buffer.from(data, "base64"));
};
const results = [];
const check = (name, ok, detail = "") => results.push(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);

await send("Page.enable");
await send("Runtime.enable");

// ---------------------------------------------------------------- Desktop
await viewport(1280, 900, false);
await navigate("/");

// Cookie consent
check("cookie banner visible on first visit", await evaluate(`!!document.querySelector('[aria-label="Cookie consent"]')`));
await evaluate(`[...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Accept all').click()`);
await sleep(200);
check(
  "cookie banner hides after Accept all and stores consent",
  await evaluate(`!document.querySelector('[aria-label="Cookie consent"]') && JSON.parse(localStorage.getItem('cookie-consent')).analytics === true`),
);
await evaluate(`[...document.querySelectorAll('footer button')].find(b => b.textContent.includes('Cookie Preferences')).click()`);
await sleep(200);
check("footer Cookie Preferences opens the dialog", await evaluate(`document.querySelector('dialog[aria-labelledby="cookie-dialog-title"]').open`));
await key("Escape");
check("Escape closes the cookie dialog", await evaluate(`!document.querySelector('dialog[aria-labelledby="cookie-dialog-title"]').open`));

// Mega-menus
for (const id of ["platform", "solutions", "integrations"]) {
  await evaluate(`document.querySelector('[aria-controls="mega-${id}"]').click()`);
  await sleep(350);
  const open = await evaluate(
    `document.querySelector('[aria-controls="mega-${id}"]').getAttribute('aria-expanded') === 'true' && !document.getElementById('mega-${id}').hidden`,
  );
  check(`${id} mega-menu opens on click`, open);
  await shot(`mega-${id}`, 760);
  await key("Escape");
  const closed = await evaluate(
    `document.querySelector('[aria-controls="mega-${id}"]').getAttribute('aria-expanded') === 'false' && document.activeElement === document.querySelector('[aria-controls="mega-${id}"]')`,
  );
  check(`${id} mega-menu closes on Escape and returns focus`, closed);
}

// Keyboard: open Platform with Enter, move across category tabs with ArrowDown
await evaluate(`document.querySelector('[aria-controls="mega-platform"]').focus()`);
await key("Enter");
check("Enter opens the Platform mega-menu", await evaluate(`!document.getElementById('mega-platform').hidden`));
await evaluate(`document.querySelector('#mega-platform [role=tab][aria-selected=true]').focus()`);
const before = await evaluate(`document.querySelector('#mega-platform [role=tab][aria-selected=true]').textContent.trim()`);
await key("ArrowDown");
const after = await evaluate(`document.querySelector('#mega-platform [role=tab][aria-selected=true]').textContent.trim()`);
const focusFollows = await evaluate(`document.activeElement.getAttribute('aria-selected') === 'true'`);
check("ArrowDown moves the mega-menu category tab", before !== after && focusFollows, `${before} -> ${after}`);
await key("Escape");

// Click outside closes
await evaluate(`document.querySelector('[aria-controls="mega-solutions"]').click()`);
await sleep(200);
await send("Input.dispatchMouseEvent", { type: "mousePressed", x: 640, y: 880, button: "left", clickCount: 1 });
await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: 640, y: 880, button: "left", clickCount: 1 });
await sleep(200);
check("clicking outside closes the mega-menu", await evaluate(`document.getElementById('mega-solutions').hidden`));

// Homepage hero tabs ("Get started" / "Book a demo"), the first tab set inside main
const tabBefore = await evaluate(`document.querySelector('main [role=tab][aria-selected=true]')?.textContent.trim() ?? null`);
await evaluate(`document.querySelector('main [role=tab][aria-selected=true]').focus()`);
await key("ArrowRight");
const tabAfter = await evaluate(`document.querySelector('main [role=tab][aria-selected=true]')?.textContent.trim() ?? null`);
const panelOk = await evaluate(
  `(() => { const t = document.querySelector('main [role=tab][aria-selected=true]'); const p = document.getElementById(t.getAttribute('aria-controls')); return !!p && !p.hidden && document.activeElement === t; })()`,
);
check("homepage hero tabs: ArrowRight selects the next tab and shows its panel", tabBefore !== tabAfter && panelOk, `${tabBefore} -> ${tabAfter}`);
await key("End");
const lastTab = await evaluate(`(() => { const tabs = [...document.querySelectorAll('main [role=tab]')]; return tabs.at(-1).getAttribute('aria-selected') === 'true'; })()`);
check("homepage hero tabs: End selects the last tab", lastTab);
// Home returns to the sign-up tab, whose email form is tested next.
await key("Home");
const firstTab = await evaluate(
  `(() => { const t = document.querySelector('main [role=tab]'); const p = document.getElementById(t.getAttribute('aria-controls')); return t.getAttribute('aria-selected') === 'true' && !p.hidden && !!p.querySelector('form[action="/signup/"]'); })()`,
);
check("homepage hero tabs: Home selects the sign-up tab with the email form", firstTab);

// Hero email form -> /signup/?email= prefill
await evaluate(`(() => { const i = document.querySelector('main form[action="/signup/"] input[name=email]'); i.value = 'jordan@company.example'; i.form.requestSubmit(); })()`);
await waitEvent("Page.loadEventFired").catch(() => {});
await sleep(900);
check(
  "hero form lands on /signup/ with the email prefilled",
  await evaluate(`location.pathname === '/signup/' && document.querySelector('input[type=email]').value === 'jordan@company.example'`),
);

// Pricing billing selector
await navigate("/pricing/");
const annual = await evaluate(`(() => { const r = [...document.querySelectorAll('[role=radio]')].find(e => /annual/i.test(e.textContent)); if (!r) return null; r.click(); return true; })()`);
await sleep(200);
check(
  "pricing billing selector switches to Annual",
  annual === true && (await evaluate(`[...document.querySelectorAll('[role=radio]')].find(e => /annual/i.test(e.textContent)).getAttribute('aria-checked') === 'true'`)),
);
check("pricing shows billed-annually terms after switching", await evaluate(`document.body.innerText.includes('Billed annually')`));

// Integration search
await navigate("/integrations/");
const searchResult = await evaluate(`(async () => {
  const input = document.querySelector('main input[type=search], main input[role=searchbox], main input[name=q]');
  if (!input) return 'no search input';
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  setter.call(input, 'slack');
  input.dispatchEvent(new Event('input', { bubbles: true }));
  await new Promise(r => setTimeout(r, 300));
  const live = document.querySelector('main [aria-live]');
  return live ? live.textContent.trim() : 'no live region';
})()`);
check("integration search filters and announces results", /1\b/.test(searchResult) && !/no /.test(searchResult), searchResult);

// Lead form validation and placeholder submission
await navigate("/book-demo/");
await evaluate(`document.querySelector('main form button[type=submit]').click()`);
await sleep(200);
const invalid = await evaluate(`document.querySelectorAll('main form [aria-invalid=true]').length`);
const focusedInvalid = await evaluate(`document.activeElement?.getAttribute('aria-invalid') === 'true'`);
check("empty lead form shows errors and focuses the first invalid field", invalid > 0 && focusedInvalid, `${invalid} invalid fields`);
await evaluate(`(() => {
  const f = document.querySelector('main form');
  const set = (n, v) => { const el = f.elements.namedItem(n); if (el) el.value = v; };
  set('firstName', 'Jordan'); set('lastName', 'Lee'); set('email', 'jordan@company.example'); set('company', 'Example Co'); set('teamSize', '11–50');
  f.querySelector('button[type=submit]').click();
})()`);
await sleep(300);
check("valid lead form shows the development-placeholder status", await evaluate(`/Development placeholder/.test(document.querySelector('main [role=status]')?.textContent ?? '')`));

// ---------------------------------------------------------------- Mobile
await viewport(375, 812, true);
await navigate("/");
await evaluate(`document.querySelector('button[aria-controls="mobile-nav"]').click()`);
await sleep(250);
check(
  "mobile menu opens as a modal and locks scroll",
  await evaluate(`!document.getElementById('mobile-nav').hidden && document.body.style.overflow === 'hidden' && document.activeElement?.getAttribute('aria-label') === 'Close menu'`),
);
await evaluate(`document.querySelector('#mobile-nav details summary').click()`);
await sleep(150);
await evaluate(`document.querySelector('#mobile-nav details details summary').click()`);
await sleep(200);
{
  const { data } = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: 375, height: 812, scale: 1 } });
  writeFileSync(join(out, "mobile-menu.png"), Buffer.from(data, "base64"));
}
await key("Escape");
check("Escape closes the mobile menu and returns focus", await evaluate(`document.getElementById('mobile-nav').hidden && document.activeElement?.getAttribute('aria-controls') === 'mobile-nav'`));

// Overflow sweep at 375px across every sitemap page
const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const paths = [...[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname), "/internal/inventory/"];
const overflowing = [];
for (const path of paths) {
  await navigate(path);
  const res = await evaluate(`(() => {
    const vw = document.documentElement.clientWidth;
    const sw = document.documentElement.scrollWidth;
    if (sw <= vw + 1) return null;
    const scrollable = (el) => { for (let p = el.parentElement; p; p = p.parentElement) { const s = getComputedStyle(p); if (/(auto|scroll|hidden|clip)/.test(s.overflowX)) return true; } return false; };
    const offenders = [...document.querySelectorAll('body *')].filter(el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.right > vw + 1 && !scrollable(el); })
      .slice(0, 3).map(el => el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.split(' ').slice(0, 3).join('.') : '') + ' right=' + Math.round(el.getBoundingClientRect().right));
    return { sw, vw, offenders };
  })()`);
  if (res) overflowing.push(`${path}: scrollWidth ${res.sw} > ${res.vw} :: ${res.offenders.join(" | ")}`);
}
check(`no horizontal overflow at 375px (${paths.length} pages)`, overflowing.length === 0, overflowing.slice(0, 10).join("\n    "));

console.log(results.join("\n"));
ws.close();
chrome.kill();
process.exit(0);
