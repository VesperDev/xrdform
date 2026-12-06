# SEO de xrdform.dev: lista de tareas

Sale del `page-audit` del 6 de diciembre de 2026 (32/70). Marca cada tarea con `[x]` al terminarla.

**Decisión:** el sitio tiene dos URLs, cada una con su HTML estático en su idioma:
`https://xrdform.dev/` en inglés y `https://xrdform.dev/es/` en español, enlazadas con `hreflang`.

## Fase 1 · Base técnica (código)

- [x] Dos URLs: `/` (EN) y `/es/` (ES), con el idioma según la URL y botones ES/EN que cambian de página
- [x] Nuevo `<title>`, meta description y H1 en cada idioma
- [x] `<link rel="canonical">` y `hreflang` (`en`, `es`, `x-default`)
- [x] Favicon SVG y `theme-color`
- [x] Open Graph y Twitter Card con imagen (`summary_large_image`)
- [x] JSON-LD `WebApplication`
- [x] `robots.txt` (con la línea `Sitemap:`) y `sitemap.xml`
- [x] Pie de página: enlace al repo de GitHub, a la documentación de Crossplane y fecha de actualización
- [ ] Autor en el pie y en el JSON-LD (cuando se decida en la fase 2)

## Fase 2 · Dar de alta (Edgar)

- [x] Google Search Console: agregar la propiedad de **dominio** `xrdform.dev` y poner el registro TXT en el DNS de Hostinger
- [x] Search Console: enviar `https://xrdform.dev/sitemap.xml` (6 dic 2026: Correcto, 2 URLs descubiertas)
- [ ] Search Console: solicitar la indexación de `/` y `/es/` con "Inspeccionar URL"
- [ ] Bing Webmaster Tools: importar el sitio desde Search Console
- [x] Imagen para redes de 1200×630 px: `og.png` (EN) y `og-es.png` (ES)
- [ ] Decidir la autoría: nombre y enlace (GitHub, LinkedIn)

## Fase 3 · Contenido (en ES y EN)

- [ ] Sección debajo de la herramienta (600–900 palabras):
  - [ ] ¿Qué es un XRD? (con YAML mínimo de v2 `Namespaced`)
  - [ ] v1 vs v2: claims vs `scope`
  - [ ] Cómo valida xrdform tu XRD (`enum`, `default`, `minimum`, `pattern`…)
  - [ ] Preguntas frecuentes (probar sin clúster, privacidad de los datos)
- [ ] Títulos H2 que digan lo que hacen, en vez de "Definición" o "Campos del spec"

## Fase 4 · AdSense (después de la fase 3)

- [ ] Solicitar AdSense (con poco texto lo pueden rechazar por "contenido de poco valor")
- [ ] `ads.txt` con el ID de editor y el script de AdSense
- [ ] Actualizar el aviso de privacidad en ES y EN, con fecha, por las cookies de AdSense
- [ ] Banner de consentimiento para visitantes de Europa, si AdSense lo pide

## Fase 5 · Difusión y enlaces

- [ ] Repo en GitHub: "Website" = `https://xrdform.dev`; topics `crossplane`, `kubernetes`, `xrd`, `platform-engineering`; enlace en el README
- [ ] PR para agregar xrdform a listas tipo awesome-crossplane
- [ ] Compartir en el Slack de Crossplane, r/kubernetes y r/devops
- [ ] Más ideas con la skill `linkbuilding`

## Fase 6 · Más adelante

- [ ] Guías aparte (por ejemplo "Migrar un XRD de v1 a v2") que enlacen a la herramienta con un ejemplo cargado
- [ ] Repetir el `page-audit` 4–6 semanas después de la indexación y revisar las búsquedas en Search Console
