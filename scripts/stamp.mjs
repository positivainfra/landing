#!/usr/bin/env node
/**
 * stamp.mjs — propaga los parciales comunes (nav y footer) a todas las páginas.
 *
 * Fuente única:
 *   partials/chrome-nav.html    → bloque <!-- pv:nav --> … <!-- /pv:nav -->
 *   partials/chrome-footer.html → bloque <!-- pv:footer --> … <!-- /pv:footer -->
 *
 * Uso:  npm run stamp
 *
 * Reglas:
 *   · Cada página de PAGES debe contener ambos marcadores (error si faltan).
 *   · Lo que haya entre marcadores se sobrescribe SIEMPRE: no edites ahí.
 *   · Para añadir una página nueva: pon los marcadores en su HTML y súmala a PAGES.
 *   · /soporte/ también se estampa (nav y pie); su CONTENIDO sigue siendo del flujo de soporte.
 *   · Una página con <html lang="en"> recibe los gemelos ingleses (chrome-nav.en.html,
 *     chrome-footer.en.html).
 */
import { readFileSync, writeFileSync, globSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// Las páginas comerciales (home, producto, casos, comparativas) las escribe
// scripts/new-web/gen.py con el nav ya puesto: NO van aquí.
const PAGES = [
  'public/novedades/index.html',
  'public/legal/extension/index.html',
  // Bases del sorteo de Instagram (26/12/2026): escrita a mano, noindex y fuera del menú y del sitemap.
  'public/sorteo/index.html',
  // Legales, en los dos idiomas: las GENERA SHOWCASEBRAIN (frontend/scripts/
  // legales-landing.tsx) desde el texto de la app. Ese guion va ANTES que este:
  // escribe la página con los marcadores vacíos y el hreflang de su pareja, y
  // aquí se estampa.
  'public/aviso-legal/index.html',
  'public/privacidad/index.html',
  'public/terminos/index.html',
  'public/en/legal-notice/index.html',
  'public/en/privacy/index.html',
  'public/en/terms/index.html',
];

// /notas/ (el blog) se estampa igual: índice y artículos.
for (const f of globSync('public/notas/**/index.html', { cwd: ROOT })) PAGES.push(f);

// /soporte/ se estampa también (decisión de Rodrigo, 02/09/2026): sus páginas
// llevan los mismos marcadores. El glob las recoge aunque el otro flujo añada artículos.
for (const f of globSync('public/soporte/es/**/index.html', { cwd: ROOT })) PAGES.push(f);

const parcial = (f) => readFileSync(resolve(ROOT, 'partials', f), 'utf8').trim();
const CHROME = {
  es: { nav: parcial('chrome-nav.html'), footer: parcial('chrome-footer.html') },
  en: { nav: parcial('chrome-nav.en.html'), footer: parcial('chrome-footer.en.html') },
};

// La barra del sorteo vive en chrome-nav.html; estas páginas reciben el nav sin ella.
// /participa/ la genera gen.py (cabecera mínima, ya sin barra): está aquí por si algún día se estampa.
const SIN_BARRA = new Set(['sorteo', 'participa', 'aviso-legal', 'privacidad', 'terminos'].map((p) => `public/${p}/index.html`));
const sinBarra = (nav) => nav.replace(/<!-- barra-sorteo [\s\S]*?<!-- \/barra-sorteo -->\n/, '');

const stamp = (html, tag, content, file) => {
  const re = new RegExp(`<!-- pv:${tag} -->[\\s\\S]*?<!-- /pv:${tag} -->`);
  if (!re.test(html)) throw new Error(`${file}: falta el marcador pv:${tag}`);
  return html.replace(re, `<!-- pv:${tag} -->\n${content}\n<!-- /pv:${tag} -->`);
};

let changed = 0;
for (const page of PAGES) {
  const path = resolve(ROOT, page);
  const before = readFileSync(path, 'utf8');
  const lang = /<html lang="en"/.test(before) ? 'en' : 'es';
  const otro = lang === 'en' ? 'es' : 'en';
  let after = stamp(before, 'nav', SIN_BARRA.has(page) ? sinBarra(CHROME[lang].nav) : CHROME[lang].nav, page);
  after = stamp(after, 'footer', CHROME[lang].footer, page);
  // Selector de idioma (cabecera, menú móvil y pie): si la página declara su gemela en
  // el otro idioma (<link rel="alternate" hreflang="en|es">, lo ponen gen-notas.py y el
  // generador de legales de SHOWCASEBRAIN), todos van ahí; si no, se quedan en la home
  // del otro idioma. Misma fuente que el hreflang: no se pueden separar.
  const gemela = after.match(new RegExp(`<link rel="alternate" hreflang="${otro}" href="https://positiva\\.studio([^"]+)">`));
  if (gemela) after = after.replace(new RegExp(`href="[^"]*"( hreflang="${otro}" lang="${otro}" data-lang-switch)`, 'g'), `href="${gemela[1]}"$1`);
  // Capa visual de la web: docs.css encima de su CSS propio y positiva.js (nav, menú, CTA).
  // Idempotente: solo se añade si falta. El «saltar» viejo sobra: el nav trae el suyo.
  after = after.replace(/\s*<a class="saltar" href="#contenido">[^<]*<\/a>/, '');
  if (!after.includes('href="/docs.css"')) after = after.replace('</head>', '<link rel="stylesheet" href="/docs.css">\n</head>');
  if (!after.includes('src="/positiva.js"')) after = after.replace('</body>', '<script src="/positiva.js" defer></script>\n</body>');
  if (after !== before) { writeFileSync(path, after); changed++; console.log(`✓ ${page}`); }
  else console.log(`· ${page} (sin cambios)`);
}
console.log(`\n${changed} página(s) actualizada(s) de ${PAGES.length}.`);
