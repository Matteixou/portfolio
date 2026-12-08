/* ───────────────────────────────────────────────────────────────────────
   npm run tele — fabrique les captures de l'écran de la télé du salon.

   Les captures de public/projects/ font 1600 px de large pour le panneau
   « Mes réalisations » (servies par next/image, redimensionnées à la
   demande). L'écran de la télé, lui, ne dépasse pas ~850 pixels réels
   même zoomé (1440 × 700, DPR 2) : il reçoit des copies de 960 px dans
   public/projects/tele/, 3 fois moins lourdes à charger et à décoder.

   À relancer après l'ajout ou le remplacement d'une capture.
   ─────────────────────────────────────────────────────────────────────── */

import sharp from "sharp";
import { mkdirSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(racine, "public", "projects");
const dossier = path.join(source, "tele");
const LARGEUR = 960;

mkdirSync(dossier, { recursive: true });

for (const nom of readdirSync(source).filter((f) => f.endsWith(".webp"))) {
  const info = await sharp(path.join(source, nom))
    .resize({ width: LARGEUR })
    .webp({ quality: 72, effort: 6 })
    .toFile(path.join(dossier, nom));
  console.log(`${nom.padEnd(24)} ${info.width} × ${info.height}  ${(info.size / 1024).toFixed(0)} Ko`);
}
