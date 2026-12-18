---
name: crear-presentacion
description: Monta una propuesta comercial de Urban Roosters desde cero con la plantilla de deck/. Actualiza el repo, hace el briefing pregunta a pregunta, genera el .md de la propuesta, lo lleva al deck y comprueba el render y el PDF. Úsala cuando alguien pida crear, montar o preparar una propuesta, presentación o deck para una marca.
---

# Crear una presentación

Todo lo de la marca es confidencial: vive en `propuestas/`, que está fuera de git. Nunca hagas
commit ni push de nada de ahí.

## 1. Repo al día

```bash
git -C "$(git rev-parse --show-toplevel)" pull --ff-only
```

Si no estás dentro del repo, clónalo primero: `gh repo clone droods/ur-plantilla-propuestas`
y trabaja dentro. Si `pull` falla por cambios locales, para y cuéntaselo a la persona: no
descartes nada.

## 2. Briefing, pregunta a pregunta

Lee `docs/instrucciones-propuesta.md` entero: manda sobre todo lo demás (campos, longitudes,
tono, reglas de cifras y fechas).

Pregunta con `AskUserQuestion`, **una pregunta por llamada**, en este orden. Si la persona ya
ha pasado un brief, una transcripción o notas, léelos antes y pregunta solo lo que falte.
Da siempre opciones cerradas cuando las haya; la persona puede escribir otra con «Other».

1. Marca (texto libre) · 2. País · 3. Idioma de la propuesta (Español / English)
4. Liga o ligas del deal (España, México, Argentina, Chile, Colombia, Perú; varias a la vez)
5. Objetivo principal de la marca · 6. Tipo de partnership (los tiers del documento)
7. Duración / jornadas · 8. Retos de la marca (para el puente estratégico)
9. Presupuesto o precios, si los hay · 10. Contacto de UR que firma la propuesta

Lo que la persona no sepa queda como `[PENDIENTE: …]`. No insistas.

## 3. Activos libres

No propongas activos vendidos. Pregunta a la persona si tiene acceso al dashboard:

- **Sí:** que abra `https://dashboard.urbanroosters.biz/inventario?liga=<id>` (`es`, `mx`, `ar`,
  `cl`, `co`, `pe`) con su sesión. Lee la tabla si puedes abrirla en el navegador; si no, que te
  diga qué sale como vendido. Solo lectura: no pulses nada que cambie datos.
- **No:** pregúntale qué activos sabe que están vendidos y deja en la propuesta
  `[PENDIENTE: confirmar disponibilidad con ventas]`.

Lo «ofrecido» a otra marca se puede proponer, avisando. Nunca escribas emails, códigos ni
claves por la persona.

## 4. El `.md` y el forecast

Crea `propuestas/<marca>-<pais>/` (minúsculas, sin tildes) y escribe ahí
`propuesta-<marca>-<pais>.md` con el formato exacto del documento. Debajo, en el chat, las
listas **Pendiente** y **Por validar**.

Forecast (slide 25), con datos de la temporada anterior:

```bash
node deck/tools/datos-temporada.mjs es   # las ligas del deal
```

- Base: impactos por jornada de la liga × jornadas contratadas. Es el techo, no la estimación.
- Por activo: si la persona tiene la Calculadora del dashboard (`/calculadora?liga=<id>`),
  `media por jornada × jornadas`, y earned media = `impactos / 1000 × CPM` de su plataforma.
  Sin ese dato, `[PENDIENTE: impactos de <activo>]`: no lo inventes. Sin CPM, 12 €.
- **Directa** = marca en pantalla o en el evento. **Indirecta** = contenido y redes.
- **Garantizado** solo lo que la persona confirme que se firma; si no, `[PENDIENTE]`. Nunca
  pases una estimación a garantizado.
- Explica el método en 3 líneas en el pie de la slide.

Enséñale el `.md` a la persona y espera su OK antes de seguir.

## 5. Del `.md` al deck

```bash
cp -R deck propuestas/<marca>-<pais>/deck
```

Edita **solo la copia** `propuestas/<marca>-<pais>/deck/index.html`, nunca `deck/`:

- `PROP`: código de propuesta (`PROP-AAAA-NNNN`; si no lo hay, `[PENDIENTE]`).
- `LIGAS_DECK`: las ligas del deal, en orden (`['es']`, `['mx','co']`…).
- `T`: un título por slide. `CH` no se toca salvo que añadas o quites slides.
- `MOU`: enlace al borrador, o vacío.
- Las slides: portada (marca y píldora de logos), insight (16), números (17), puente (18),
  tiers (19), hero assets (21–22), tabla de activos (23, con su `data-pil` y tier), plan (24),
  forecast (25), inversión (26), próximos pasos (27).
- El logo de la marca y sus fotos, en `assets/` de la copia, con los nombres de slot de
  `CLAUDE.md` §6. Si no los hay, deja el placeholder: nunca una imagen rota.
- Respeta `CLAUDE.md` (§1 decisiones cerradas, §3 tokens): sin colores nuevos, titulares en
  blanco, sin `!important` fuera de print.
- Quita la nota «Cifras de ejemplo» de cada pie donde pongas cifras reales.

## 6. Comprobar el render y el PDF

```bash
cd propuestas/<marca>-<pais>/deck && npx -y live-server --port=8080 --no-browser
```

Abre `http://localhost:8080/#1` en el navegador que tengas y recorre todas las slides
(`#N`). Comprueba: nada se sale de la slide, ninguna imagen rota, no quedan textos de ejemplo
donde había dato, y las fuentes han cargado (`[...document.fonts].filter(f=>f.status==='loaded').length > 0`;
`document.fonts.check()` da falsos positivos).

PDF: imprime desde el navegador con «Gráficos de fondo» activado o, si tienes Chrome:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --disable-gpu \
  --no-pdf-header-footer --print-to-pdf=propuesta.pdf "http://localhost:8080/#1"
```

Debe salir una página por slide a 1920×1080 (30 con una liga, 40 con seis). Cuenta las
páginas (`mdls -name kMDItemNumberOfPages propuesta.pdf` en Mac) y mira la primera y la última.

## 7. Entrega

Resume a la persona: dónde está el deck y el PDF, la lista de **Pendiente** y de **Por
validar**, y qué activos has descartado por estar vendidos.
