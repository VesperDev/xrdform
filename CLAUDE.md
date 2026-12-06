# CLAUDE.md

Guía para Claude Code al trabajar en este repositorio.

## Qué es

**xrdform** es una herramienta web para diseñar y probar **Composite Resource Definitions (XRD)** de Crossplane. Se publica en https://xrdform.dev con GitHub Pages (repo `VesperDev/xrdform`).

Funciona en los dos sentidos:
- **Formulario → XRD:** el usuario define los campos del `spec` y obtiene el YAML del XRD.
- **XRD → formulario:** pega un XRD existente y lo revisa como formulario.
- **Prueba:** llena el formulario, ve los errores que daría Kubernetes y obtiene el YAML del XR (Crossplane v2) o del Claim (v1).

## Reglas del proyecto

- **Sitio estático sin build:** no hay build, bundler, framework ni `package.json`. No los agregues sin preguntar. Los archivos son:
  - `index.html`: la página en **inglés** (`https://xrdform.dev/`).
  - `es/index.html`: la página en **español** (`https://xrdform.dev/es/`). Tiene el mismo HTML que `index.html`, con los textos en español.
  - `app.css` y `app.js`: el CSS y el JS compartidos, cargados con rutas absolutas (`/app.css`, `/app.js`).
  - `favicon.svg`, `robots.txt` y `sitemap.xml`.
  - `og.png` (EN) y `og-es.png` (ES): imágenes para redes de 1200×630 px. Si cambia el título o la propuesta del sitio, hay que rehacerlas.
- **Los dos HTML van siempre juntos:** si cambias el HTML de uno, haz el mismo cambio en el otro. El `<head>` de cada uno tiene su `<title>`, meta description, `canonical`, `hreflang`, Open Graph y JSON-LD en su idioma. Al cambiar el contenido, actualiza `lastmod` en `sitemap.xml` y el texto `updated` de `I18N`.
- **Dependencias externas solo por CDN**, con versión fija: `js-yaml` 4.1.0 desde cdnjs (global `jsyaml`) y Google Fonts (Space Grotesk, Inter, JetBrains Mono).
- **Sin backend:** el estado se guarda solo en `localStorage` (clave `xrd-designer-v1`). Nunca envíes datos del usuario a ningún servidor; es una promesa del README.
- **Aviso de privacidad** (`privBody` en `I18N`, se abre con el enlace del pie o con `#privacidad` / `#privacy`): si agregas un servicio de terceros, una clave de `localStorage`, analítica o anuncios, actualiza el aviso en los dos idiomas y su fecha.
- **Interfaz en español e inglés.** Todo texto visible vive en el diccionario `I18N` (`es` y `en`, con las mismas claves) y se usa con `t('clave', ...args)`; en el HTML estático, con `data-i18n` (texto), `data-i18n-html` (HTML) o `data-i18n-aria` (`aria-label`). Nunca escribas un texto directamente en el código. El idioma de la página sale de `<html lang>`. Los botones ES / EN son enlaces a `/es/` y `/`, y guardan la elección en `localStorage` con la clave `xrd-lang`. Solo la página en inglés redirige: a `/es/` si el usuario eligió español o, si no eligió, si su navegador está en español (`navigator.languages`). `/es/` nunca redirige, para que Google pueda indexar las dos URLs. En el HTML estático, los textos con `data-i18n` deben coincidir con `I18N` en el idioma de cada página. Los términos de Kubernetes y Crossplane se quedan en inglés en los dos idiomas: `spec`, `enum`, `kind`, `claim`, etc.
- **La página empieza vacía:** sin valores en Definición, sin campos en el spec y con la carga masiva vacía. Los ejemplos van como `placeholder` y nunca como valor; solo "Cargar ejemplo" llena datos.
- **Soporte de versiones:** Crossplane v2 (`apiextensions.crossplane.io/v2`, `scope: Namespaced` o `Cluster`, sin claims) y v1 (con `claimNames`). La opción por defecto es v2 `Namespaced`.
- **Tema claro y oscuro:** usa variables CSS con `light-dark()`. La página también respeta `data-theme` en `:root`.
- Debe funcionar en móvil, desde 360px, sin scroll horizontal.
- `CNAME` debe contener solo `xrdform.dev`. No borres `CNAME` ni `.nojekyll`.

## Estructura de `app.js`

El script está dentro de un bloque `{ ... }`, cargado al final del `<body>` de cada HTML. Secciones principales:

| Parte | Funciones / elementos |
|---|---|
| Idiomas | `I18N`, `LANG_URL`, `lang` (de `<html lang>`), `t()`, `applyLang()`, enlaces `.lang [data-lang]` |
| Modelo de un campo | `nf()` crea `{id, name, type, required, description, def, enumv, min, max, pattern, itemType, open, children}`. Los valores se guardan como strings. |
| Estado global | `S = {meta, fields, values}`; `save()` lo guarda y `snap()`/`hist` manejan Deshacer. |
| Editor de campos | `fieldHTML()`, `renderEditor()`, eventos delegados en `#fields` |
| Carga masiva | `#bulkGo`. Sintaxis por línea: `ruta.campo: tipo[!] [= a\|b]` y `tipo[]` para listas. |
| Vista del formulario | `formHTML()`, `renderForm()`, `getV`/`setV` por ruta (array de claves) |
| Validación | `build()` + `conv()` producen el `spec` y un mapa de errores; las claves son `JSON.stringify(ruta)`. |
| Avisos del XRD | `lint()` revisa el grupo, el kind, nombres repetidos, regex inválidas, mínimo mayor que máximo, etc. |
| Generar XRD | `sch()`, `objSch()`, `xrd()`. Un objeto sin hijos se marca con `x-kubernetes-preserve-unknown-fields: true`. |
| Importar XRD | `fromObj()`, `fromSch()`, `#impGo`. Las palabras clave fuera de `KNOWN` se avisan y no se conservan. Al importar, `toBulk()` escribe los campos en `#bulkIn` con la sintaxis de carga masiva y abre ese panel. |
| Aviso de privacidad | `<dialog id="priv">`, `openPriv()`, enlace `#privT` en el pie |
| Salida | `renderOut()` actualiza los YAML, errores, avisos y contadores del encabezado. |

Si agregas una regla nueva de OpenAPI (por ejemplo `format` o `x-kubernetes-validations`), actualiza en conjunto: el modelo `nf()`, el editor (`fieldHTML`), `sch()`, `fromSch()` + `KNOWN`, `conv()` si se puede validar en el navegador, y `lint()`.

## Cómo probar

```bash
python3 -m http.server 8080   # abrir http://localhost:8080
```

Para revisar la sintaxis del JS sin navegador:

```bash
node --check app.js
```

Después de un cambio, prueba en el navegador:
1. **Cargar ejemplo:** debe mostrar 2 errores a propósito (`numberReplicas` 12 > máximo 10, y una sola subred cuando se piden 2).
2. Importar el XRD de la pestaña XRD y verificar que el resultado sea el mismo.
3. Cambiar entre v2 Namespaced, v2 Cluster y v1.
4. Revisar en modo oscuro y a 400px de ancho.
5. Cambiar entre ES y EN: se abre la otra URL (`/es/` o `/`), todos los textos, errores y avisos cambian, el trabajo se conserva, y al volver a `/` se respeta el idioma elegido.

## Despliegue

GitHub Pages desde `main` en la raíz. Hacer push a `main` publica el sitio. Como `.dev` exige HTTPS, "Enforce HTTPS" debe estar activo.

## Sobre el usuario

- Responde **en español**.
- Está aprendiendo Crossplane, Helm y Argo CD: explica con ejemplos concretos de YAML.
- Haz commit o push solo cuando lo pida.
