# assets

Imágenes nombradas **por rol y slot**, no por contenido, para que cambiar de propuesta
sea dejar caer ficheros con los mismos nombres.

| Slot            | Ratio | Nombre              |
|-----------------|-------|---------------------|
| Portada         | 16:9  | `s01_cover.jpg`     |
| Foto de evento  | 4:3   | `sNN_card_a.jpg`    |
| Hero / jornada  | 16:9  | `sNN_hero.jpg`      |
| Avatar, MC      | 1:1   | `sNN_mc_a.jpg`      |
| Retrato, póster | 3:4   | `sNN_poster.jpg`    |

Ratios del brand book: 16:9, 4:3, 1:1, 3:4.

## logos/

| Fichero | Qué es | Uso en el deck |
|---|---|---|
| `ur-logo-blanco.svg` | Monograma UR en blanco `#F5F5F2` | **Cabecera de slide** (8 slides, 64px) |
| `ur-logo.svg` | Monograma original, **relleno negro** | No usar sobre fondo oscuro: es invisible |
| `tag_logo_blanco.svg` | Wordmark "the Urban Roosters", contorno blanco | **Portada y cierre** |
| `portada-ur-logo.svg` | El mismo wordmark con contorno en degradado gris | Sin uso de momento |
| `logo_fms.svg` | Escudo Freestyle Master Series, blanco | Sin uso de momento. Disponible. |

El monograma original viene con `fill="#000"`, que sobre `--c-bg` (`#0A0A0A`) no se ve.
La variante blanca es ese mismo fichero con el relleno cambiado al token de texto. Si
el monograma se actualiza en origen, hay que regenerar la variante:

```bash
sed 's/fill="#000"/fill="#F5F5F2"/g' ur-logo.svg > ur-logo-blanco.svg
```

**Nota:** el emblema del gallo que mencionan las brand guidelines no está aquí.
`portada-ur-logo.svg` es un wordmark, no el gallo.
