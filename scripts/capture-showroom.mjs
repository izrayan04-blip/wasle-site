#!/usr/bin/env node
/**
 * Captures des démos WASLE (pages Réalisations et Store) — aucune dépendance.
 *
 * Pilote Google Chrome en headless via le protocole DevTools (CDP) et écrit :
 *   - public/showroom/<version>-{mobile,desktop,full}.webp
 *   - src/content/showroom-captures.json (dimensions, empreinte, date)
 *
 * Utilisation :
 *   npm run captures                 toutes les démos
 *   npm run captures -- 4less helmoto   seulement ces versions
 *
 * Chrome est détecté automatiquement (macOS / Linux) ou via CHROME_PATH.
 * Une démo injoignable n'arrête pas les autres : sa capture précédente est conservée.
 */
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { showroom } from "../src/content/showroom.ts";
import { storeItems } from "../src/content/store.ts";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = path.join(ROOT, "public", "showroom");
const MANIFEST_PATH = path.join(ROOT, "src", "content", "showroom-captures.json");

const UA_DESKTOP =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const UA_MOBILE =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1";

/** Formats produits. `clipScale` réduit l'image finale sans changer la mise en page. */
const FORMATS = {
  // Applications : écran de téléphone net (affiché ~300 px de large).
  mobile: { width: 390, height: 844, dpr: 1.5, mobile: true, clipScale: 1, quality: 80 },
  // Vignette mobile des sites (petit téléphone posé devant l'écran).
  mobileThumb: { width: 390, height: 844, dpr: 1, mobile: true, clipScale: 0.5, quality: 76 },
  // Écran d'ordinateur, haut de page.
  desktop: { width: 1440, height: 900, dpr: 1, mobile: false, clipScale: 0.75, quality: 78 },
};
const FULL_MAX_HEIGHT = 4800; // hauteur max capturée pour le défilement au survol (px CSS)
const FULL_SCALE = 0.6;
const NAV_TIMEOUT = 45_000;
const BASE_SETTLE = 3_500;
const CONCURRENCY = 3;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (...a) => console.log("[captures]", ...a);

// --------------------------------------------------------------------------- cibles
function targets() {
  const list = [];
  for (const item of showroom) for (const v of item.versions) list.push(v);
  for (const s of storeItems) list.push(s.version);
  const only = process.argv.slice(2).filter((a) => !a.startsWith("-"));
  return only.length ? list.filter((v) => only.includes(v.id)) : list;
}

// --------------------------------------------------------------------------- Chrome
function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ];
  return candidates.find((p) => p && existsSync(p));
}

async function launchChrome() {
  const bin = findChrome();
  if (!bin) throw new Error("Chrome introuvable. Installer Google Chrome ou définir CHROME_PATH.");
  const profile = await mkdtemp(path.join(tmpdir(), "wasle-captures-"));
  const args = [
    "--headless=new",
    "--remote-debugging-port=0",
    `--user-data-dir=${profile}`,
    "--no-first-run",
    "--no-default-browser-check",
    "--hide-scrollbars",
    "--mute-audio",
    "--disable-dev-shm-usage",
    "--disable-features=Translate,MediaRouter",
    // WebGL en rendu logiciel : les scènes 3D (ex. GemValue) apparaissent sur les captures.
    "--enable-unsafe-swiftshader",
    "--use-angle=swiftshader",
    "--ignore-gpu-blocklist",
    "--window-size=1440,900",
  ];
  // Les runners Linux (CI) n'autorisent pas le bac à sable de Chrome.
  if (process.platform === "linux") args.push("--no-sandbox");
  const proc = spawn(bin, args, { stdio: "ignore" });

  const portFile = path.join(profile, "DevToolsActivePort");
  for (let i = 0; i < 150 && !existsSync(portFile); i++) await sleep(100);
  if (!existsSync(portFile)) throw new Error("Chrome n'a pas démarré.");
  const [port, wsPath] = (await readFile(portFile, "utf8")).trim().split("\n");

  const close = async () => {
    proc.kill("SIGTERM");
    await sleep(300);
    await rm(profile, { recursive: true, force: true }).catch(() => {});
  };
  return { wsUrl: `ws://127.0.0.1:${port}${wsPath}`, close };
}

// --------------------------------------------------------------------------- CDP
class CDP {
  constructor(url) {
    this.url = url;
    this.seq = 0;
    this.pending = new Map();
    this.listeners = new Set();
  }

  async open() {
    this.ws = new WebSocket(this.url);
    await new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve, { once: true });
      this.ws.addEventListener("error", () => reject(new Error("Connexion CDP impossible")), { once: true });
    });
    this.ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject, method } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(`${method}: ${msg.error.message}`));
        else resolve(msg.result);
      } else if (msg.method) {
        for (const l of this.listeners) l(msg);
      }
    });
  }

  send(method, params = {}, sessionId) {
    const id = ++this.seq;
    this.ws.send(JSON.stringify({ id, method, params, sessionId }));
    return new Promise((resolve, reject) => this.pending.set(id, { resolve, reject, method }));
  }

  waitFor(method, sessionId, timeout) {
    return new Promise((resolve) => {
      const timer = setTimeout(() => {
        this.listeners.delete(listener);
        resolve(null); // délai dépassé : on capture quand même ce qui est affiché
      }, timeout);
      const listener = (msg) => {
        if (msg.method === method && msg.sessionId === sessionId) {
          clearTimeout(timer);
          this.listeners.delete(listener);
          resolve(msg.params);
        }
      };
      this.listeners.add(listener);
    });
  }

  close() {
    try {
      this.ws.close();
    } catch {
      /* déjà fermé */
    }
  }
}

// --------------------------------------------------------------------------- WebP
/** Lit largeur/hauteur d'un WebP (VP8, VP8L ou VP8X). */
function webpSize(buf) {
  const chunk = buf.toString("ascii", 12, 16);
  if (chunk === "VP8X") return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) };
  if (chunk === "VP8 ") return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
  if (chunk === "VP8L") {
    const b = buf.readUInt32LE(21);
    return { width: 1 + (b & 0x3fff), height: 1 + ((b >> 14) & 0x3fff) };
  }
  throw new Error("WebP illisible");
}

async function saveShot(base64, file) {
  const buf = Buffer.from(base64, "base64");
  await writeFile(path.join(OUT_DIR, file), buf);
  const hash = createHash("sha1").update(buf).digest("hex").slice(0, 10);
  // Le paramètre ?v= change à chaque nouvelle capture : le cache navigateur suit.
  return { src: `/showroom/${file}?v=${hash}`, ...webpSize(buf), bytes: buf.length };
}

// --------------------------------------------------------------------------- capture
async function openPage(cdp, version, format) {
  const { targetId } = await cdp.send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await cdp.send("Target.attachToTarget", { targetId, flatten: true });
  const s = (method, params) => cdp.send(method, params, sessionId);

  await s("Page.enable");
  await s("Emulation.setDeviceMetricsOverride", {
    width: format.width,
    height: format.height,
    deviceScaleFactor: format.dpr,
    mobile: format.mobile,
  });
  await s("Emulation.setUserAgentOverride", {
    userAgent: format.mobile ? UA_MOBILE : UA_DESKTOP,
    acceptLanguage: "fr-BE,fr;q=0.9",
  });
  if (format.mobile) await s("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
  await s("Emulation.setScrollbarsHidden", { hidden: true }).catch(() => {});
  if (version.capture?.reducedMotion) {
    // Le site saute alors son intro animée : capture nette, sans état intermédiaire.
    await s("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  }

  const close = () => cdp.send("Target.closeTarget", { targetId }).catch(() => {});
  try {
    const loaded = cdp.waitFor("Page.loadEventFired", sessionId, NAV_TIMEOUT);
    const nav = await s("Page.navigate", { url: version.url });
    if (nav.errorText) throw new Error(nav.errorText);
    await loaded;
    await sleep(BASE_SETTLE + (version.capture?.delay ?? 0));
    await assertHealthy(s);
  } catch (err) {
    await close();
    throw err;
  }
  return { s, close };
}

/**
 * Une démo en panne ne doit pas remplacer une bonne capture : si la page affiche
 * un écran d'erreur, on abandonne et l'ancienne image reste en ligne.
 */
const ERROR_SCREENS = [
  "Connexion interrompue",
  "Application error",
  "This page could not be found",
  "DEPLOYMENT_NOT_FOUND",
  "Internal Server Error",
  "502 Bad Gateway",
  "503 Service",
];
async function assertHealthy(s) {
  const { result } = await s("Runtime.evaluate", {
    expression: "document.body ? document.body.innerText.slice(0, 4000) : ''",
    returnByValue: true,
  });
  const text = String(result?.value ?? "");
  const hit = ERROR_SCREENS.find((e) => text.includes(e));
  if (hit) throw new Error(`écran d'erreur détecté (« ${hit} »)`);
  if (text.trim().length < 8) throw new Error("page vide");
}

async function shoot(s, format, extra = {}) {
  const { data } = await s("Page.captureScreenshot", {
    format: "webp",
    quality: format.quality,
    clip: { x: 0, y: 0, width: format.width, height: format.height, scale: format.clipScale },
    ...extra,
  });
  return data;
}

async function captureVersion(cdp, version) {
  const entry = {};
  const id = version.id;

  if (version.view === "mobile") {
    const page = await openPage(cdp, version, FORMATS.mobile);
    try {
      entry.mobile = await saveShot(await shoot(page.s, FORMATS.mobile), `${id}-mobile.webp`);
    } finally {
      await page.close();
    }
    return entry;
  }

  // Sites : haut de page + page complète (survol) + petite vue mobile.
  const page = await openPage(cdp, version, FORMATS.desktop);
  try {
    entry.desktop = await saveShot(await shoot(page.s, FORMATS.desktop), `${id}-desktop.webp`);

    const { result } = await page.s("Runtime.evaluate", {
      awaitPromise: true,
      returnByValue: true,
      expression: `(async () => {
        const wait = (ms) => new Promise((r) => setTimeout(r, ms));
        const max = Math.min(document.documentElement.scrollHeight, ${FULL_MAX_HEIGHT});
        for (let y = 0; y < max; y += Math.round(innerHeight * 0.7)) {
          window.scrollTo({ top: y, behavior: "instant" });
          await wait(180);
        }
        window.scrollTo({ top: 0, behavior: "instant" });
        await wait(900);
        return Math.min(document.documentElement.scrollHeight, ${FULL_MAX_HEIGHT});
      })()`,
    });
    const height = Math.max(FORMATS.desktop.height, Number(result?.value) || FORMATS.desktop.height);
    const full = await page.s("Page.captureScreenshot", {
      format: "webp",
      quality: 70,
      captureBeyondViewport: true,
      clip: { x: 0, y: 0, width: FORMATS.desktop.width, height, scale: FULL_SCALE },
    });
    entry.full = await saveShot(full.data, `${id}-full.webp`);
  } finally {
    await page.close();
  }

  const thumb = await openPage(cdp, version, FORMATS.mobileThumb);
  try {
    entry.mobile = await saveShot(await shoot(thumb.s, FORMATS.mobileThumb), `${id}-mobile.webp`);
  } finally {
    await thumb.close();
  }
  return entry;
}

// --------------------------------------------------------------------------- main
async function main() {
  const list = targets();
  if (!list.length) {
    log("Aucune version à capturer.");
    return;
  }
  await mkdir(OUT_DIR, { recursive: true });

  let manifest = { generatedAt: null, captures: {} };
  if (existsSync(MANIFEST_PATH)) {
    manifest = JSON.parse(await readFile(MANIFEST_PATH, "utf8"));
  }

  const chrome = await launchChrome();
  const cdp = new CDP(chrome.wsUrl);
  await cdp.open();

  const failures = [];
  const queue = [...list];
  const worker = async () => {
    while (queue.length) {
      const version = queue.shift();
      const started = Date.now();
      try {
        const entry = await captureVersion(cdp, version);
        manifest.captures[version.id] = { ...entry, capturedAt: new Date().toISOString() };
        const kb = Object.values(entry).reduce((t, f) => t + f.bytes, 0) / 1024;
        log(`✓ ${version.id} (${Math.round(kb)} Ko, ${((Date.now() - started) / 1000).toFixed(1)} s)`);
      } catch (err) {
        failures.push(version.id);
        log(`✗ ${version.id} : ${err.message} — capture précédente conservée`);
      }
    }
  };

  try {
    await Promise.all(Array.from({ length: Math.min(CONCURRENCY, list.length) }, worker));
  } finally {
    cdp.close();
    await chrome.close();
  }

  // On ne garde dans le manifeste que les champs utiles au site.
  for (const entry of Object.values(manifest.captures)) {
    for (const key of ["mobile", "desktop", "full"]) if (entry[key]) delete entry[key].bytes;
  }
  manifest.generatedAt = new Date().toISOString();
  await writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n");

  log(`${list.length - failures.length}/${list.length} capture(s) à jour.`);
  if (failures.length === list.length) process.exitCode = 1;
}

main().catch((err) => {
  console.error("[captures]", err.message);
  process.exitCode = 1;
});
