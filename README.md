# Plantilla de propuestas · Urban Roosters

La plantilla de deck de UR para montar propuestas de patrocinio, con una skill de Claude.
Repo público: se clona sin cuenta ni permisos. Las propuestas que montes son confidenciales y no se suben nunca.

## Para empezar

Abre un Claude (Claude Code) o un Codex nuevo y pega esto:

> Clona https://github.com/droods/ur-plantilla-propuestas, entra en la carpeta y sigue
> `.claude/skills/crear-presentacion/SKILL.md` para montar una propuesta. Hazme las
> preguntas del briefing de una en una.

Nada más: el resto lo explica el propio repo.

## Qué hay

| Carpeta | Qué es |
|---|---|
| `deck/` | La plantilla: `index.html` (se abre en el navegador), `assets/` y `tools/` |
| `docs/instrucciones-propuesta.md` | El formato del `.md` de una propuesta (14 secciones) |
| `.claude/skills/` | La skill `crear-presentacion` |
| `propuestas/` | Tus propuestas. **Fuera de git**: no se sube nunca |

## Instalar (una vez)

Necesitas `git`, [Node](https://nodejs.org) y Claude Code
(la app de escritorio, pestaña Code, o `claude` en la terminal).

```bash
gh repo clone droods/ur-plantilla-propuestas
```

Abre Claude Code en esa carpeta. La skill se carga sola: está en `.claude/skills/` del
repo, no hay que instalar nada más. Para tenerla al día basta con `git pull` (la skill lo hace
sola al empezar).

## Crear una propuesta

En Claude Code, dentro de la carpeta del repo, escribe `/crear-presentacion` o «monta una
propuesta para [marca]». Claude actualiza el repo, te hace el briefing pregunta a pregunta y
te deja el deck y el PDF en `propuestas/<marca>-<pais>/`.

Opcional: si tienes cuenta en el dashboard (<https://dashboard.urbanroosters.biz>), Claude
mira ahí qué activos están vendidos. Sin cuenta, te lo pregunta a ti.

## Reglas

- Los briefs, precios y decks de marcas son confidenciales: siempre en `propuestas/`.
- No se hace commit de propuestas ni se cambia `deck/` desde aquí. Si ves algo que mejorar en
  la plantilla, díselo a Pedro.
- Ver el deck a mano: `cd deck && npx -y live-server --port=8080`. PDF: imprimir desde el
  navegador con «Gráficos de fondo».

Detalles de la plantilla (tokens, tipos de slide, contrato de datos): `CLAUDE.md`.
