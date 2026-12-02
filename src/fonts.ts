// Schriften, die früher als installierte System-Schrift der Cloud vorausgesetzt wurden: Inter, Inter Display, JetBrains Mono.
// Jetzt als Dateien im Projekt (public/fonts, OFL: OFL-Inter.txt, OFL-JetBrainsMono.txt) -> gleiches Aussehen auf jedem Rechner
// (Cloud und Windows-PC). Wird einmal in Root.tsx geladen und gilt für alle Kompositionen.
// Quellen: rsms/inter v4.1 (web/Inter-*.woff2, web/InterDisplay-*.woff2), JetBrains/JetBrainsMono v2.304 (fonts/variable).
// Inter bewusst FESTE Einzelschnitte, nicht InterVariable: die variable Fassung schaltet bei großer Schrift automatisch auf das
// engere Display-Design (opsz) -> Untertitel schmaler, anderer Zeilenumbruch. Abgleich mit dem Cloud-Video out/erster-adhan-2d.mp4
// (Dez. 2026): feste Inter 4.1 = Cloud (PSNR ~38 dB wie reine Kompression), variable Inter 4.1 / Inter 3.19 weichen sichtbar ab.
// Zwischenstärken (550, 650 …) rundet der Browser auf den nächsten Schnitt – wie in der Cloud mit festen Schnitten.
import { continueRender, delayRender, staticFile } from "remotion";

const FONTS: [string, string, string, string][] = [
  ["Inter", "fonts/inter-400.woff2", "400", "normal"],
  ["Inter", "fonts/inter-500.woff2", "500", "normal"],
  ["Inter", "fonts/inter-600.woff2", "600", "normal"],
  ["Inter", "fonts/inter-700.woff2", "700", "normal"],
  ["Inter", "fonts/inter-800.woff2", "800", "normal"],
  ["Inter", "fonts/inter-900.woff2", "900", "normal"],
  ["Inter", "fonts/inter-500-italic.woff2", "500", "italic"],
  ["Inter Display", "fonts/inter-display-400.woff2", "400", "normal"],
  ["Inter Display", "fonts/inter-display-500.woff2", "500", "normal"],
  ["Inter Display", "fonts/inter-display-600.woff2", "600", "normal"],
  ["Inter Display", "fonts/inter-display-700.woff2", "700", "normal"],
  ["Inter Display", "fonts/inter-display-800.woff2", "800", "normal"],
  ["Inter Display", "fonts/inter-display-900.woff2", "900", "normal"],
  ["JetBrains Mono", "fonts/jetbrains-mono-variable.ttf", "100 800", "normal"],
];

if (typeof document !== "undefined" && typeof FontFace !== "undefined") {
  const h = delayRender("Schriften laden (Inter, Inter Display, JetBrains Mono)");
  Promise.all(
    FONTS.map(([fam, file, weight, style]) =>
      new FontFace(fam, `url(${staticFile(file)})`, { weight, style }).load().then((f) => (document as any).fonts.add(f)),
    ),
  )
    .then(() => continueRender(h))
    .catch(() => continueRender(h));
}
