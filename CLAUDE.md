# CLAUDE.md

Guía para Claude Code al trabajar en este repositorio.

## Qué es

**xrdform** es una herramienta web para diseñar y probar **Composite Resource Definitions (XRD)** de Crossplane. Se publica en https://xrdform.dev con GitHub Pages (repo `VesperDev/xrdform`).

Funciona en los dos sentidos:
- **Formulario → XRD:** el usuario define los campos del `spec` y obtiene el YAML del XRD.
- **XRD → formulario:** pega un XRD existente y lo revisa como formulario.
- **Prueba:** llena el formulario, ve los errores que daría Kubernetes y obtiene el YAML del XR (Crossplane v2) o del Claim (v1).

## Reglas del proyecto

- **Un solo archivo estático:** todo (HTML, CSS y JS) vive en `index.html`. No hay build, bundler, framework ni `package.json`. No los agregues sin preguntar.
- **Dependencias externas solo por CDN**, con versión fija: `js-yaml` 4.1.0 desde cdnjs (global `jsyaml`) y Google Fonts (Space Grotesk, Inter, JetBrains Mono).
- **Sin backend:** el estado se guarda solo en `localStorage` (clave `xrd-designer-v1`). Nunca envíes datos del usuario a ningún servidor; es una promesa del README.
- **Aviso de privacidad** (`privBody` en `I18N`, se abre con el enlace del pie o con `#privacidad` / `#privacy`): si agregas un servicio de terceros, una clave de `localStorage`, analítica o anuncios, actualiza el aviso en los dos idiomas y su fecha.
- **Interfaz en español e inglés.** Todo texto visible vive en el diccionario `I18N` (`es` y `en`, con las mismas claves) y se usa con `t('clave', ...args)`; en el HTML estático, con `data-i18n` (texto), `data-i18n-html` (HTML) o `data-i18n-aria` (`aria-label`). Nunca escribas un texto directamente en el código. El idioma se detecta con `navigator.languages` (si no es `es` ni `en`, usa inglés) y la elección del usuario se guarda en `localStorage` con la clave `xrd-lang`. Los términos de Kubernetes y Crossplane se quedan en inglés en los dos idiomas: `spec`, `enum`, `kind`, `claim`, etc.
- **La página empieza vacía:** sin valores en Definición, sin campos en el spec y con la carga masiva vacía. Los ejemplos van como `placeholder` y nunca como valor; solo "Cargar ejemplo" llena datos.
- **Soporte de versiones:** Crossplane v2 (`apiextensions.crossplane.io/v2`, `scope: Namespaced` o `Cluster`, sin claims) y v1 (con `claimNames`). La opción por defecto es v2 `Namespaced`.
- **Tema claro y oscuro:** usa variables CSS con `light-dark()`. La página también respeta `data-theme` en `:root`.
- Debe funcionar en móvil, desde 360px, sin scroll horizontal.
- `CNAME` debe contener solo `xrdform.dev`. No borres `CNAME` ni `.nojekyll`.

## Estructura de `index.html`

El script está dentro de un bloque `{ ... }` al final del `<body>`. Secciones principales:

| Parte | Funciones / elementos |
|---|---|
| Idiomas | `I18N`, `detectLang()`, `t()`, `applyLang()`, botones `.lang [data-lang]` |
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
python3 -c "import re;s=open('index.html').read();open('/tmp/x.js','w').write(re.findall(r'<script>(.*?)</script>',s,re.S)[0])" && node --check /tmp/x.js
```

Después de un cambio, prueba en el navegador:
1. **Cargar ejemplo:** debe mostrar 2 errores a propósito (`numberReplicas` 12 > máximo 10, y una sola subred cuando se piden 2).
2. Importar el XRD de la pestaña XRD y verificar que el resultado sea el mismo.
3. Cambiar entre v2 Namespaced, v2 Cluster y v1.
4. Revisar en modo oscuro y a 400px de ancho.
5. Cambiar entre ES y EN: todos los textos, errores y avisos deben cambiar, y el idioma debe conservarse al recargar.

## Despliegue

GitHub Pages desde `main` en la raíz. Hacer push a `main` publica el sitio. Como `.dev` exige HTTPS, "Enforce HTTPS" debe estar activo.

## Sobre el usuario

- Responde **en español**.
- Está aprendiendo Crossplane, Helm y Argo CD: explica con ejemplos concretos de YAML.
- Haz commit o push solo cuando lo pida.
