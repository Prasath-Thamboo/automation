/**
 * Génère le logo des emails depuis le SVG de la charte (`velekya-logo-complet.svg`).
 * Les clients mail (Gmail, Outlook…) n'affichent pas le SVG : on joint un PNG
 * au message (image intégrée `cid:velekya-logo`, voir `apps/api/src/mail/brand.ts`).
 *
 *   node brand/generate-email-logo.mjs
 *
 * Rendu par le Chromium de Playwright (comme `generate-app-icons.mjs`), en 3x
 * pour les écrans haute densité. Sorties :
 * - brand/velekya-logo-email.png (référence, lisible) ;
 * - apps/api/src/mail/brand-logo-png.ts (même image en base64, embarquée dans l'API).
 */
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { readFileSync, writeFileSync } from "node:fs";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const require = createRequire(resolve(root, "e2e/package.json"));
const { chromium } = require("@playwright/test");

// Affiché à 160 × 48 dans les emails ; rendu en 3x.
const WIDTH = 480;
const HEIGHT = 144;

const svg = readFileSync(resolve(here, "velekya-logo-complet.svg"), "utf8")
  .replace(/width="\d+"/, `width="${WIDTH}"`)
  .replace(/height="\d+"/, `height="${HEIGHT}"`);

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT } });
  await page.setContent(`<html><body style="margin:0;background:transparent">${svg}</body></html>`);
  const png = await page.locator("svg").screenshot({ omitBackground: true });
  writeFileSync(resolve(here, "velekya-logo-email.png"), png);
  writeFileSync(
    resolve(root, "apps/api/src/mail/brand-logo-png.ts"),
    `/**
 * FICHIER GÉNÉRÉ par \`node brand/generate-email-logo.mjs\` — ne pas modifier à la main.
 * Logo complet de la charte v2.0, PNG ${WIDTH} × ${HEIGHT} (affiché à ${WIDTH / 3} × ${HEIGHT / 3}).
 */
export const EMAIL_LOGO_PNG_BASE64 =
  "${png.toString("base64")}";
`,
  );
  console.log(`velekya-logo-email.png : ${png.length} octets`);
} finally {
  await browser.close();
}
