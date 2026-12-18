// Saca de deck/index.html los reports de la temporada anterior (LIGAS[..].res)
// y los de las jornadas (rep en CAL), en JSON. Solo lee: no cambia el deck.
// Uso: node deck/tools/datos-temporada.mjs [es mx ...]
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const html = readFileSync(fileURLToPath(new URL('../index.html', import.meta.url)), 'utf8');

// Copia el literal que sigue a «var NOMBRE =» contando llaves.
function literal(nombre) {
  const i = html.indexOf(`var ${nombre} = {`);
  if (i < 0) return null;
  let p = html.indexOf('{', i), d = 0, j = p;
  for (; j < html.length; j++) { if (html[j] === '{') d++; else if (html[j] === '}' && --d === 0) break; }
  return new Function(`return (${html.slice(p, j + 1)})`)();
}

// '+2.069M' → 2069000000 · '47,8M' → 47800000 · '1,5K' → 1500
export function cifra(t) {
  if (t == null || t === '') return null;
  const m = String(t).replace(/[+\s€]/g, '').match(/^([\d.]*\d(?:,\d+)?)([KMB]?)$/i);
  if (!m) return null;
  const n = parseFloat(m[1].replace(/\./g, '').replace(',', '.'));
  return Math.round(n * ({ K: 1e3, M: 1e6, B: 1e9 }[m[2].toUpperCase()] || 1));
}

const LIGAS = literal('LIGAS') || {}, CAL = literal('CAL') || {};
const pedidas = process.argv.slice(2);
const salida = {};
for (const [id, l] of Object.entries(LIGAS)) {
  if (pedidas.length && !pedidas.includes(id)) continue;
  const r = l.res || {};
  const jornadas = (r.jornadas || []).length || (r.texto ? 1 : null);
  const imp = cifra(r.impactos);
  const reps = ((CAL.ligas || {})[id]?.j || []).filter(j => j && j.rep).map(j => ({ fecha: j.f, ciudad: j.c, impactos: cifra(j.rep.impactos) }));
  salida[id] = {
    liga: l.n, temporada: r.temp || null,
    impactos: imp, views: cifra(r.views), unicos: cifra(r.unicos), asistentes: cifra(r.asistentes),
    visual: cifra(r.visual), pico: cifra(r.pico), jornadas,
    impactosPorJornada: imp && jornadas ? Math.round(imp / jornadas) : null,
    redes: Object.fromEntries((r.redes || []).map(([k, v]) => [k, cifra(v)])),
    reportsDeJornada: reps,
  };
}
console.log(JSON.stringify(salida, null, 1));
