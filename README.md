# Plantilla de propuestas · Urban Roosters

La plantilla de deck de UR para montar propuestas de patrocinio, con tres skills de Claude.
Repo privado y de uso interno.

## Qué hay

| Carpeta | Qué es |
|---|---|
| `deck/` | La plantilla: `index.html` (se abre en el navegador), `assets/` y `tools/` |
| `docs/instrucciones-propuesta.md` | El formato del `.md` de una propuesta (14 secciones) |
| `.claude/skills/` | Las tres skills |
| `propuestas/` | Tus propuestas. **Fuera de git**: no se sube nunca |

## Instalar (una vez)

Necesitas acceso al repo en GitHub, `git`, [Node](https://nodejs.org) y Claude Code
(la app de escritorio, pestaña Code, o `claude` en la terminal).

```bash
gh repo clone droods/ur-plantilla-propuestas
```

Abre Claude Code en esa carpeta. Las skills se cargan solas: están en `.claude/skills/` del
repo, no hay que instalar nada más. Para tenerlas al día basta con `git pull` (la skill de crear
presentación lo hace sola al empezar).

## Las skills

| Skill | Para qué | Cómo pedirla |
|---|---|---|
| `crear-presentacion` | De cero a deck y PDF: briefing pregunta a pregunta, `.md`, deck, comprobación | «Monta una propuesta para [marca]» o `/crear-presentacion` |
| `consultar-activos` | Qué está vendido, ofrecido o libre en una liga | «¿Qué activos quedan libres en México?» |
| `forecast-impactos` | Forecast de la slide 25, con método y lo que falta | «Haz el forecast de esta propuesta» |

`consultar-activos` lee la pantalla Inventario del dashboard
(<https://dashboard.urbanroosters.biz/inventario>) con **tu** sesión: entras con tu email y el
código que te llega. No hay tokens ni claves que configurar. Si no tienes cuenta, pídesela a
tu responsable.

## Reglas

- Los briefs, precios y decks de marcas son confidenciales: siempre en `propuestas/`.
- No se hace commit de propuestas ni se cambia `deck/` desde aquí. Si ves algo que mejorar en
  la plantilla, díselo a Pedro.
- Ver el deck a mano: `cd deck && npx -y live-server --port=8080`. PDF: imprimir desde el
  navegador con «Gráficos de fondo».

Detalles de la plantilla (tokens, tipos de slide, contrato de datos): `CLAUDE.md`.
