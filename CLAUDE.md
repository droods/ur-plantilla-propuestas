# Plantilla de propuestas de Urban Roosters

Motor de presentaciones en HTML: **una sola página autocontenida** (`deck/index.html`) que se
ve en el navegador, se navega como un deck y se imprime a PDF a 1920×1080. Sin build, sin
dependencias. Se abre `deck/index.html` y funciona.

Este repo es la copia para el equipo. La plantilla se mantiene en el repo interno de UR y se
trae aquí cuando cambia: **no se mejora la plantilla desde aquí.** Cada propuesta se monta en
una copia (ver `.claude/skills/crear-presentacion`).

## Si te piden una propuesta

Sigue `.claude/skills/crear-presentacion/SKILL.md` paso a paso, con `docs/instrucciones-propuesta.md`.

## Reglas de este repo

- **Nada confidencial en git.** Briefs, precios, `.md` de propuesta y decks de marcas reales van
  en `propuestas/`, que está en `.gitignore`. Nunca se hace commit de ellos.
- **Sin secretos.** Ni claves, ni tokens, ni `.dev.vars`. El inventario se consulta con la
  sesión de cada persona en el dashboard.
- **No inventar datos.** Lo que falte va `[PENDIENTE: qué falta]` o `[entre corchetes]`.
- Formato del contenido de una propuesta: `docs/instrucciones-propuesta.md`.

## 1. Decisiones ya cerradas

No volver a abrirlas sin que Pedro lo pida.

| Decisión | Valor | Por qué |
|---|---|---|
| **Canvas** | 1920 × 1080 | La escala tipográfica del brand book de UR está escrita para este tamaño. A 1456 habría que multiplicar cada valor por 0,758 y dejaría de ser el brand book. |
| **Orden de la propuesta** | Contexto · FMS (con un subcapítulo por liga) · Partnership Proposal · ¿Cómo? · Próximos pasos · Anexos | Lo fijó Pedro en diciembre de 2026. Ver sección 5. |
| **Grid** | Sin grid de 12 columnas | Descartado expresamente. Maquetación libre con márgenes `--pg-x: 96px` y `--pg-y: 72px`. |
| **Color del sponsor** | **No hay** | "Full Urban". Un solo juego de tokens. El acento es siempre `#00F67A`. No se construye capa de marca para el sponsor. |
| **CSS** | Una sola capa | Cero `!important` fuera de `@media print`. Si hace falta uno, la regla está mal puesta. |
| **3D** | Sin three.js | Si en algún momento hace falta un plano de recinto, se usa un motor isométrico en canvas 2D (ver referencias). |
| **Imágenes que faltan** | Placeholder gris etiquetado | Regla del brand book: nunca una imagen rota. El placeholder dice su slot y su ratio. |

---

## 3. Tokens de marca

Copiados literalmente de las brand guidelines de UR. **No inventar valores nuevos.**

### Color

| Token | Hex | Uso |
|---|---|---|
| `--c-bg` | `#0A0A0A` | Fondo de toda slide. Color dominante. |
| `--c-surface` | `#161616` | Tarjetas y cajas de imagen. |
| `--c-surface-2` | `#1E1E1E` | Segundo nivel de superficie. |
| `--c-line` | `#2C2C2C` | Bordes finos y separadores. |
| `--c-text` | `#F5F5F2` | Texto e iconos principales. |
| `--c-muted` | `#797977` | Texto secundario y etiquetas. |
| `--c-accent` | `#00F67A` | **Acento único.** Barras, kickers, pills, cifras. |
| `--c-letterbox` | `#030303` | Fuera del canvas, solo chrome del visor. |

- **Balance 60·30·10:** 60% fondo, 30% neutros, 10% acento.
- **Acento único:** `#00F67A` y nada más. Sin verdes alternativos, sin rojos ni azules de estado.
- **Velos:** `--fondo-velo: .48` sobre foto a sangre, `--caja-velo: .88` sobre caja.
- **Sin remate superior.** La barra de acento de 4px en el borde superior de cada slide
  se quitó en noviembre de 2026 por decisión de Pedro, como **cambio de guideline**, no
  como excepción. Pendiente de reflejarlo en las brand guidelines (ver sección 7).
- **Excepción al acento único: la píldora de la portada.** Arriba a la izquierda, píldora clara
  (`.pildora`, fondo `--c-text`) con el logo de la marca y el de UR, a color y separados por «×».
  Admite 2 o 3 logos: uno por `<li>`. Excepción expresa de Pedro (dic 2026). Los logos a color
  solo van aquí y en el muro.
- **Excepción al acento único: los calendarios** (slides 10, 19 y 24, y sus leyendas; Pedro, dic 2026).
  Fuera de ahí no se usan.

  | Token | Hex | Uso | Texto encima |
  |---|---|---|---|
  | `--c-cal-int` | `#A200F5` | Parón internacional y evento internacional genérico. En las fases, los colores van con transparencia | Claro |
  | `--c-cal-pre` | `#F5A200` | Pretemporada | Oscuro |
  | `--c-cal-fwc` | `#9AA0B3` | Freestyle World Cup | Oscuro |
  | `--c-cal-fms` | `#E4D388` | FMS Internacional | Oscuro |
- **Excepción al acento único: el muro de marcas.** La slide de sponsors enseña los logos
  a color, con sus colores de marca. Es una excepción expresa de Pedro. La versión a una tinta sigue disponible en `assets/sponsors_logos/neutros/`.

### Tipografía

| Rol | Familia | Token |
|---|---|---|
| Display | **Oswald** 500 | `--font-display` — titulares, condensada, alto impacto |
| Sans | **Archivo** | `--font-sans` — UI, body, labels. Ancho variable 75–125% |
| Sign | **Teko** 600 | `--font-sign` — **reservada** al #MakeItReal y elementos decorativos. En el cierre (slide 28), **400** |

Escala (tamaño / interlineado, px, a 1920 de ancho):

| Nivel | Clase | Valor |
|---|---|---|
| Display XL | `.dxl` | 96 / 104 |
| Display L | `.dl` | 64 / 72 |
| Display M | `.dm` | 48 / 56 |
| Kicker | `.kicker` | 24 / 32 · Archivo, peso 700, `font-stretch: 125%`, mayúsculas |
| Body | `.body` | 20 / 32 |
| Label | `.label` | 16 / 16 · mayúsculas |
| Figure XL | `.fig` | 128 / 128 · Oswald, en acento |

**Titulares siempre enteros en blanco** (dic 2026, decisión de Pedro): `.dxl`, `.dl`, `.dm` y la
frase de la slide 16 no llevan palabras en verde. El acento queda para kickers, cifras, barras
y estados.

**Nota:** Lora itálica, que en los decks de TCB hacía las tarjetas de capítulo y los
titulares de stories, **no tiene equivalente en UR**. Esa función va a Oswald. Teko está
reservada y no se usa como tercera voz de uso general.

### Espaciado, radios

8pt: `--s-1` 8px · `--s-2` 16 · `--s-3` 24 · `--s-4` 32 · `--s-6` 48 · `--s-8` 64 · `--s-10` 80 · `--s-12` 96 · `--s-16` 128.

Logo UR de cabecera: `--logo-h` **56px** (7 × 8pt), decisión de Pedro. No hay un `--s-7`:
es un token propio del logo, no un paso de espaciado. `--logo-ratio` es la proporción del
monograma (940,6 / 810,5) para reservarle el ancho.

Radios: `--r-sm` 4px · `--r-media` 16px (fotos y cajas de media).

Clear space: el titular guarda al menos 16px respecto al logo UR. `.pg-ti` reserva a su
derecha el ancho del logo más `--s-2`.

---

## 5. Tipos de slide disponibles

Plantilla v2 (diciembre de 2026): 39 slides con 6 ligas, en el orden que fijó Pedro. La tabla
numera con una sola liga (29 slides); con las 6, de la 15 en adelante se suman 10. La portada es la
pantalla de entrada.

| # | Slide | Clase / estructura |
|---|---|---|
| 01 | La oportunidad para [Marca] | `.pg.cover` + `.pildora` (2 o 3 logos) |
| | **Contexto** | |
| 02 | Teaser | `.reel`: `<video>` + `.kpis.dos` con seis `.kpi` |
| 03 | UR en 6 cifras | `.pg.foto` + `.sum`. Única slide con cifras en Archivo |
| 04 | Global Reach | `.mundo`: `svg.mapa` + `.pais`. **Interactiva**: `data-c` une mapa y lista |
| 05 | Audiencia | `.aud`. `li.gr` pinta la barra en gris |
| 06 | Cuatro verticales | `.g.c4.full` con `.mcard`; titular en `.dm` |
| 07 | Marcas que confían en nosotros | `ul.muro` |
| 08 | Brand cases | `.caru`: carrusel de ocho `.cs`: la portada llena la tarjeta y abajo, sobre negro al 72%, van marca, país (`.lug`), qué hicimos y cifra de impactos. Solo se arrastra: las tarjetas no se pulsan (dic 2026). La portada lleva `.bleed` para que no se amplíe. En el PDF los datos van debajo de la portada. Mentos, en TBD |
| | **FMS** | |
| 09 | Ecosistema competitivo | `.duo.acor` con la pirámide de tres niveles. **Interactiva** |
| 10 | Calendario | `.calendario`, lo pinta el JS desde `CAL`. **Interactiva**: meses, fases, ligas (con su cartel) e internacionales. Las jornadas jugadas llevan check y abren su report en un pop-up |
| 11 | Una jornada, tres capas | `.duo.acor.capas`: cerrada, una diana de frente; al abrir una capa (`.abre`) pasa a la figura isométrica. Es el mismo SVG. **Interactiva** |
| 12 | La jornada, tres momentos | `.g.c3` con `.mcard` y `.tags` |
| 13 | Liga · Line Up | `.pg.conposter`: `.slot.poster` + `ol.mcs`. La pinta el JS desde `LIGAS` |
| 14 | Liga · Results | `.res`. La pinta el JS desde `LIGAS` |
| | **Partnership Proposal** | |
| 15 | Partnership Proposal | `.pg.foto` + `.alz` con los pilares en `.alz-p`, sobre una línea continua de 2px con puntos |
| 16 | Insight de campaña | `.pg.foto` + `.velo` + `.frase` con `.q`, sin caja. Fondo: `s16_fondo.jpg` |
| 17 | La oportunidad en números | `.uno`: one-pager, resumen a la izquierda (`.card.flat`) y seis `.kpi` |
| | **¿Cómo?** | |
| 18 | Puente estratégico | `.puente`: retos de la marca, idea en el centro (`.medio`, borde y texto en acento) y lo que aporta UR |
| 19 | ¿Cómo puedes acompañarnos? | `.tiers` con tres `.card.niv` + `.presencia`, pintada desde `CAL`. **Interactiva**: tiers y selector de país |
| 20 | Pilares del partnership | `.g.c5` con `.pilar` |
| 21, 22 | Hero assets | `.hero` (`.inv` invierte el lado). Duplicar por asset |
| 23 | Tabla de activos | `table.inv.act` + `.filtro`. **Interactiva**: los filtros salen del `data-pil` de cada fila. Tier: `1 · 2 · 3`, `2 · 3` o `3` |
| 24 | Calendario y momentos clave | `.plan`: `.fl` por fila y `grid-column` por mes (2 = primer mes) |
| 25 | Forecast del partnership | `.fore2`: lo estimado a la izquierda, lo garantizado a la derecha (`.card.flat.gar`) |
| | **Próximos pasos** | |
| 26 | Inversión | `table.inv.pre` |
| 27 | Próximos pasos | `.pasos`: `.lista` con el número suelto + contacto (`.card.flat`). El enlace del MoU sale de `MOU` |
| 28 | Cierre | `.pg.foto` + `.adios` y `.firma` (logo, #MakeItReal en Teko 400 y texto legal). Todo en blanco. El texto legal sustituye al pie: no lleva `.pg-ft` |
| | **Anexos** | |
| 29 | Caso en detalle | `.caso` |
  recupera, hay que volver a ponerla en `T` y `CH`.
- **Sin boxes rellenos de acento en reposo** (dic 2026): `.card.acc` ya no existe. Las cajas
  destacadas van en negro (`.card.flat`). Los tiers de la 19 pasan a `--c-line` al pasar, con
  el foco o al tocar, y no llega al PDF.
- **Acordeones de la 9 y la 11:** empiezan cerrados, con la figura en reposo, cada vez que se
  entra en la slide. Pulsar el nivel abierto lo cierra. En la 9, el abierto no lleva borde verde.
- **Presencia (slide 19), 52 semanas de julio a junio:** la prueba piloto es una sola jornada de
  FMS, de J1 a J5 (Under no cuenta, y solo salen las que no han pasado); la liga nacional es
  always on de Under a la última jornada; el plan global, always on todo el año, con los
  eventos internacionales en `--c-cal-int`.
- **Cifras únicas (dic 2026):** 46 eventos, 90 Pro MCs y 10 ligas, que son 9 nacionales más
  FMS World Series.
- **FMS World Series y Freestyle World Cup (FWC) son competiciones distintas.** No unificar.
- **Lo que va `[entre corchetes]` se rellena por deal.** Las slides con cifras de ejemplo lo
  dicen en el pie: quitar esa nota al poner las reales.
- **Fases del calendario:** los rangos de `CAL.fases` son una propuesta sacada de las fechas,
  pendiente de validar por Pedro. Al validarlos, quitar `.valida` y la nota del pie del detalle.
- **En el PDF** lo interactivo sale desplegado: los ocho casos en una fila, los tres niveles,
  las tres capas, todos los activos y la presencia de las seis ligas. El calendario sale por
  meses y añade una página con todas las fechas (`.pdf-cal`): 40 páginas con las 6 ligas, 30 con una.
- **Controles nuevos:** Intro y espacio sobre un botón de la slide actúan sobre él, no pasan de
  slide. Un `role="button"` propio necesita su `keydown`.
- **Ligas:** póster en `s13_poster_<id>.jpg`, fotos de resultados en `s14_card_a_<id>.jpg` y `_b_`, MCs
  en `assets/mcs/<id>/`. Las seis ligas del deck tienen póster y fotos de MCs. Las seis tienen sus dos fotos de resultados: `a`, horizontal (2:1), y `b`, casi cuadrada. Originales en `~/Claude/UrbanRoosters/material-ligas`, fuera del repo (los de Figma, en `figma/`; los que son un gris liso son huecos sin imagen, no se integran); en el
  deck, los pósters van a 1080×1350 en sRGB y las fotos de MC a 208×208. Los nombres van como en su póster;
  la plaza «Under» del de México es Dalia. En Perú manda la tabla,
  no el póster, que lleva a Chang y Clyphonebeat y no a Ghetto ni Eukli (decisión de Pedro, dic 2026).
  Seguidores: exactos en España, México, Chile, Colombia y Perú; abreviados en Argentina. Resultados: todas menos Caribe, Brasil y Reino Unido; son de la
  temporada anterior.
- **Results de Perú:** es un solo evento (torneo clasificatorio). En `res`, `unicos:false` quita esa caja y
  `views` ocupa su hueco, `pies` cambia las notas, `nota` el pie y `texto` sustituye a los asistentes por
  jornada. Sirve para cualquier liga con un solo evento.
- Las cifras admiten signo y miles (`+2.069M`). Un MC lleva sus títulos como cuarto dato, «—» si no
  tiene. Con `total`, las tarjetas salen numeradas: los MCs van de más a menos seguidores. Siempre
  «Seguidores totales», nunca «personas alcanzadas»: hay seguidores repetidos entre MCs.

**Pantalla de entrada** (`.vin`, antes del deck, no es slide): mosaico 4×3 de 11 fotos
(`assets/intro/01–11.jpg`, la 04 ocupa dos filas), wordmark `portada-ur-logo.svg` centrado
y la frase en `.kicker`. Calcada de la slide 1 de `dev.urbanroosters.biz/decks/intro-v1`.
Sale al abrir; se entra con clic, Intro, espacio o →. Con `#N` (N > 1) en la URL se salta.
No cuenta en `T` ni en `CH` y no se imprime.

Patrones de uso:

- Cualquier elemento con clase `.a` y `style="--i:N"` entra en cascada.
- Una cifra que cuenta: `<b class="fig" data-n="2600000" data-suf="%">0</b>`. Con
  decimales, `data-dec="1"` (`4,5B`). El JS escribe el valor final al cargar, así que el
  PDF sale con las cifras reales; al entrar en la slide cuentan desde 0.
- Un capítulo nuevo genera su tarjeta de transición solo, por `CH`. Dura 1,8 s y se salta con una
  tecla, un clic o un toque. Con foto, va a sangre con `--fondo-velo` y el nombre en blanco; sin
  foto, lisa en verde. Las fotos van en `assets/capitulos/`, a 1920×1080: `01` Contexto, `02` FMS,
  `03` Partnership Proposal, `04` ¿Cómo? y `05` Próximos pasos. Son genéricas: se cambian dejando
  otra con el mismo nombre. Anexos va liso. Se precargan al abrir. Sale al entrar por la primera slide del capítulo.
- Slides interiores: el monograma va como `<img class="lg-ur">` hijo directo de `.pg`, y
  se coloca solo arriba a la derecha. No hay fila de cabecera: el kicker arranca a la
  altura del logo. La portada lleva la píldora de logos y su `.pg-meta`;
  el cierre, el monograma centrado.
- Pie: `<span class="l"><b data-prop></b><span>Urban Roosters · Confidencial</span></span>`
  y `<span class="n"></span>` vacío. Una nota interna va como tercer `<span>` dentro de `.l`.

---

## 6. Assets

### Logos — resueltos

| Fichero | Qué es | Uso |
|---|---|---|
| `ur-logo-blanco.svg` | Monograma UR en blanco `#F5F5F2` | **Slides interiores**, arriba a la derecha, 56px, y centrado en el cierre |
| `ur-logo.svg` | Monograma original, **relleno negro** | **Píldora de la portada**, sobre fondo claro. Nunca sobre fondo oscuro: es invisible |
| `tag_logo_blanco.svg` | Wordmark "the Urban Roosters", contorno blanco | **Sin uso** desde la ronda de dic 2026. Disponible. |
| `portada-ur-logo.svg` | El mismo wordmark con contorno en degradado gris | **Pantalla de entrada** |
| `logo_fms.svg` | Escudo Freestyle Master Series, blanco | **Sin uso todavía.** Disponible. |

El monograma original viene con `fill="#000"` y sobre `--c-bg` no se ve. La variante blanca
es ese mismo fichero con el relleno cambiado. Si el original se actualiza, regenerar:

```bash
sed 's/fill="#000"/fill="#F5F5F2"/g' ur-logo.svg > ur-logo-blanco.svg
```

El emblema del gallo que mencionan las guidelines **no está** entre los ficheros entregados;
`portada-ur-logo.svg` es un wordmark, no el gallo.

Los SVG escritos desde el escritorio de Claude llevan un manifiesto C2PA de procedencia que
los engorda ~65%. El dibujo es idéntico. No es un problema.

### Otras carpetas ya disponibles

| Carpeta | Contenido | Estado |
|---|---|---|
| `assets/fonts/` | woff2 de Archivo, Oswald, Teko y Covered By Your Grace, con `LICENCIA.md` | **En uso** (menos Covered By Your Grace, que no está en el brand book). |
| `assets/flags/` | 14 banderas SVG (ar, br, cl, co, cu, do, es, gb, mx, pe, pr, sv…) | **En uso** en el calendario, a color. |
| `assets/sponsors_logos/` | 32 logos PNG: Burger King, Red Bull, KFC, JD, Pepsi Max, LG, Vans, G-Shock, Vicio, Frank's RedHot, OCB, Playz… | **En uso** en el muro de marcas, a color. Son de baja resolución (30–76px de alto). |
| `assets/sponsors_logos/neutros/` | Los mismos 32, a una tinta `#F5F5F2`, generados con `tools/neutralizar-logos.py` | **Sin usar.** Alternativa al color. |

### Convención de nombres de imagen

Por rol y slot, no por contenido, para que cambiar de propuesta sea dejar caer ficheros
con los mismos nombres.

| Slot | Ratio | Nombre |
|---|---|---|
| Portada | 16:9 | `s01_cover.jpg` |
| Foto de evento | 4:3 | `sNN_card_a.jpg` |
| Hero / jornada | 16:9 | `sNN_hero.jpg` |
| Avatar, MC | 1:1 | `sNN_mc_a.jpg` |
| Retrato, póster | 3:4 | `sNN_poster.jpg` |

Ratios del brand book: **16:9, 4:3, 1:1, 3:4**. El 9:16 para mockups de redes **no está en
las guidelines todavía** — pendiente de decidir.

Un `.slot` sin imagen se pinta como placeholder gris con su etiqueta. Para ponerle imagen:
`style="background-image:url(assets/sNN_x.jpg)"` y el JS le quita la etiqueta.

---

## 8. Cómo trabajar

### Desarrollo con recarga en vivo

```bash
cd deck
npx -y live-server --port=8080     # recarga sola al guardar
```

Editar en una ventana, ver el deck en la otra. No hay build: el ciclo es instantáneo.

### Navegación del deck

Números, flechas, `espacio`, swipe, rueda horizontal, `F` pantalla completa, `Esc` salir.
`#7` en la URL abre directo en la slide 7.

### PDF

Imprimir desde el navegador con "gráficos de fondo" activado. Sale una slide por página a
1920×1080. Las animaciones se desactivan solas en impresión.

### Añadir una slide

Duplicar la `<section class="pg">` del tipo más parecido, añadir su título a `T` y ajustar
los rangos de `CH` si cambia el reparto de capítulos.

### Verificar de verdad

Para comprobar el render sin depender de lo que se ve a ojo, Chrome headless con Playwright
sirve: cargar `index.html`, mover `location.hash` y capturar `.vstage`. **Ojo:** en entornos
sin acceso a Google Fonts el render sale con la tipografía del sistema y
`document.fonts.check()` devuelve `true` igualmente — es un falso positivo. Comprobar
siempre con `[...document.fonts]`, que sí está vacío cuando no han cargado. Autohospedar las
fuentes (pendiente nº1) elimina este problema de raíz.

---

