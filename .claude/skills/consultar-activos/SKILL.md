---
name: consultar-activos
description: Consulta en el dashboard de UR qué activos de patrocinio están vendidos, ofrecidos o libres en una liga, para no proponer lo que ya está vendido. Solo lectura. Úsala antes de proponer activos en una propuesta o cuando pregunten qué queda libre.
---

# Consultar activos

## De dónde sale

La tabla es la pantalla **Inventario** del dashboard:
`https://dashboard.urbanroosters.biz/inventario?liga=<id>` con `<id>` = `es`, `mx`, `cl`,
`ar`, `co`, `pe`, `wc-co`, `wc-mx` o `wc-sel`. Cada fila es un activo con su estado (libre,
ofrecido, quedan N, vendido, sobrevendido, abierto), a quién está vendido u ofrecido y, en FMS,
sus impactos y EMV por temporada. Los datos son una foto de los Excels de ventas y de Twenty;
la fecha sale en la propia pantalla.

Está detrás del login del equipo (email + código). **No hay token ni clave que configurar:**
cada persona entra con su cuenta y la skill lee la página con esa sesión.

## Pasos

1. Abre la URL de la liga en el navegador del que disponga Claude en esta sesión.
2. Si sale la pantalla de entrar, pide a la persona que entre ella con su email y su código.
   Tú no escribes emails, códigos ni contraseñas.
3. Lee la tabla como texto (no captura). Para cada activo: nombre, grupo, estado, vendido,
   vendido a, ofrecido a, impactos, EMV.
4. Devuelve tres listas: **Libres** (incluye «abierto» y «quedan N»), **Ofrecidos a otra
   marca** (se pueden proponer avisando) y **Vendidos** (no se proponen). Indica la fecha
   de los datos.
5. Guarda el resultado en `propuestas/<marca>-<pais>/activos-<liga>.md` si hay propuesta en
   marcha. Nunca en otra carpeta: los nombres de marcas clientes son confidenciales.

Solo lectura: no pulses nada que cambie datos (formularios de edición, botones de guardar).

## Si no se puede leer

- **Sin acceso** (la cuenta no tiene permiso): que lo pida a su responsable.
- **La página no existe todavía** (404): el inventario no está publicado. Pide a la persona
  que confirme con ventas qué está vendido y deja en la propuesta
  `[PENDIENTE: confirmar disponibilidad de activos con ventas]`.
- **Alternativa de solo lectura:** si la persona tiene el conector de Twenty en Claude, puedes
  buscar ahí los deals cerrados de la temporada (solo `find_records` / `group_records`, nunca
  crear ni editar). Avisa de que Twenty no tiene el detalle por activo de la pantalla.

No uses nunca claves de Supabase (`service_role` ni ninguna otra) ni las guardes en el repo.
