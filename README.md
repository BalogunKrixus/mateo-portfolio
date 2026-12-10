# Mateo España Portilla · Portfolio

Bilingual (Spanish / English) portfolio for Mateo España Portilla, Colombian graphic designer and illustrator based in Leicester, UK. Headlines are set in **Sample Sans**, the display typeface Mateo is designing with Christopher Balogun ([source](https://github.com/BalogunKrixus/samplesans)).

Plain HTML, CSS and JavaScript: no build step, no frameworks. Open `index.html` in a browser and it works.

**Español abajo ↓**

## Editing the site

Almost everything lives in **`js/content.js`**:

| What | Where in `content.js` |
| --- | --- |
| Name, email, social links, photo | `person` |
| All interface text, bio, CV, skills | `t.es` and `t.en` (keep both in step) |
| Projects | `projects` (order in the file = order on the page; the first is shown large) |
| Filter categories | `cats` |
| "Draft" ribbon at the top | `draft: true` → set to `false` when it goes live |

### Adding a project

1. Put the images in `images/`, e.g. `images/my-project-1.jpg` (JPG or WebP, about 1600px wide).
2. Copy one of the project blocks in `content.js` and change its fields: `id` (unique, no spaces), `title`, `client`, `year`, `cats`, `colour` (`vermilion`, `cobalt`, `marigold`, `ink`, `rose`, `leaf`), `tools`, `summary` (es + en), `cover` and `images`.

### Contact form

The form sends messages to `person.formEmail` through [FormSubmit](https://formsubmit.co) (free, no account). **The very first message triggers a one-time activation email from FormSubmit to that inbox: open it and click "Activate Form"**, otherwise messages won't arrive. After activating, FormSubmit offers a random alias you can use in place of the email address to hide it from bots.

### Photo

Set `person.photo` to `images/mateo.jpg` and `photoCrop` to `false`. Until then the hero crops the portrait from the 2024 portfolio.

### Images

In this first draft the images load straight from Behance. Before launch, download them (or Mateo's higher-resolution exports) into `images/` and point `cover` / `images` at the local files: hotlinked images can disappear if Behance changes its URLs.

## The font

`fonts/SampleSansWeb-Regular.woff2` is a web build of Sample Sans v1.000. Because v1.000 has no accents yet, `tools/build-webfont.py` adds stopgap Spanish characters (á é í ó ú ü ñ, capitals, ¡ ¿) from the font's own shapes. When Sample Sans ships real accents, rebuild from the font repo and delete the patch. The font is under the SIL Open Font License (`fonts/OFL.txt`).

## Publishing with GitHub Pages

1. Push this repository to GitHub.
2. **Settings → Pages → Build and deployment → Deploy from a branch**, branch `main`, folder `/ (root)`.
3. The site appears at `https://<user>.github.io/<repo>/` within a minute or two. Every push to `main` updates it.

---

## Español

Portafolio bilingüe de Mateo España Portilla. Los titulares usan **Sample Sans**, la tipografía que Mateo diseña con Christopher Balogun.

### Cómo editar

Casi todo está en **`js/content.js`**:

- `person`: nombre, correo, redes y foto.
- `t.es` y `t.en`: todos los textos, la bio y la hoja de vida. Cambia siempre las dos versiones.
- `projects`: los proyectos. El orden del archivo es el orden en la página; el primero se ve grande.
- `draft: true`: la cinta amarilla de "borrador". Ponla en `false` cuando el sitio esté listo.

### Agregar un proyecto

1. Guarda las imágenes en `images/` (JPG o WebP, unos 1600 px de ancho).
2. Copia un bloque de proyecto en `content.js` y cambia sus campos: `id` (único, sin espacios), `title`, `client`, `year`, `cats`, `colour`, `tools`, `summary` (es y en), `cover` e `images`.

### Formulario de contacto

Los mensajes llegan a `person.formEmail` a través de FormSubmit. **El primer mensaje envía un correo de activación a esa bandeja: ábrelo y haz clic en "Activate Form"**; si no, los mensajes no llegarán.

### Foto

Cambia `person.photo` a `images/mateo.jpg` y `photoCrop` a `false`.

### Publicar

En GitHub: **Settings → Pages → Deploy from a branch → main / (root)**. Cada cambio que subas a `main` actualiza el sitio.

> **Tip:** after editing `css/` or `js/` files, bump the `?v=` number on their links in `index.html` (e.g. `?v=2` → `?v=3`) so visitors see the change straight away instead of an old cached copy.
