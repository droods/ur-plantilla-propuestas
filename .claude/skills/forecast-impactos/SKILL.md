---
name: forecast-impactos
description: Estima los impactos de una propuesta de UR (slide 25, «Forecast del partnership») a partir de los reports de la temporada anterior y de los activos elegidos. Separa estimado de garantizado, explica el método y marca como [PENDIENTE] lo que no tenga dato. Úsala al montar una propuesta o cuando pidan un forecast.
---

# Forecast de impactos

## Datos de partida

1. **Reports de la temporada anterior**, del propio deck:

   ```bash
   node deck/tools/datos-temporada.mjs es mx   # las ligas del deal
   ```

   Da por liga: impactos totales, views, únicos, asistentes, impacto visual, pico, jornadas,
   impactos por jornada, reparto por red y los reports de jornada que haya en `CAL`.
2. **Media por activo**: pantalla **Calculadora** del dashboard,
   `https://dashboard.urbanroosters.biz/calculadora?liga=<id>` (se lee igual que en
   `consultar-activos`: con la sesión de la persona, solo lectura). Por activo de contenido
   (YouTube, Streaming, RRSS) da la media de impactos por jornada, las jornadas, los impactos
   y el EMV, y arriba el CPM de cada plataforma en esa liga. El Inventario añade los impactos
   de temporada de los activos de evento.
3. **Lo contratado**: activos elegidos, unidades, jornadas y ligas (del `.md` de la propuesta).

## Método

Por cada activo elegido y cada liga:

- Activos de contenido (Calculadora): `media por jornada × jornadas contratadas`.
- Activos de evento (Inventario): `impactos de temporada × (jornadas contratadas / jornadas de
  la liga)`.
- Sin dato en ninguna de las dos: no lo estimes. Pon `[PENDIENTE: impactos de <activo> en <liga>]`.
- **Directa** = activos con la marca en pantalla o en el evento (soportes, naming, rondas,
  spots). **Indirecta** = contenido y redes (clips, posts, embajadores). Si no está claro,
  pregúntalo.
- **Earned media** = `impactos / 1000 × CPM` de la plataforma en esa liga (Calculadora). Sin
  CPM, a 12 € (el del pie de la slide 25) y dilo en el pie.
- **Comprobación**: la suma no puede pasar de los impactos totales de la liga en la temporada
  anterior × (jornadas contratadas / jornadas). Si pasa, avisa: algo está mal.
- Views, audiencia y tiempo en pantalla: solo con dato. Si no, `[PENDIENTE]`.
- Redondea como el deck: `24,6M`, `170K €`.

**Garantizado** solo lo que la persona confirme que se firma (impactos mínimos, CPM máximo,
compensación). Por defecto, todo `[PENDIENTE: lo decide ventas]`. Nunca pases una estimación
a garantizado.

## Salida

1. Tabla Directa / Indirecta / Total con Views, Impactos, Audiencia, Earned media y Tiempo.
2. Top 6 activos por impactos (para las barras de la slide: `--v` = % sobre el mayor).
3. Bloque «Garantizado».
4. **Método**, en 3–5 líneas, con la temporada y la fecha de los datos usados.
5. Lista de `[PENDIENTE]`.

Si hay propuesta en marcha, va en la sección de forecast del `.md` en `propuestas/` y luego
en la slide 25 de la copia del deck.
