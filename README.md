# xrdform

Diseñador visual de **Composite Resource Definitions (XRD)** de Crossplane.

- **Formulario → XRD:** define los campos del `spec` (tipos, obligatorios, `default`, `enum`, mínimos, máximos, `pattern`, objetos y listas anidadas) y obtén el YAML del XRD.
- **XRD → formulario:** pega un XRD existente y revísalo como formulario.
- **Prueba:** llena el formulario, mira los errores que daría Kubernetes y obtén el YAML del XR (v2) o del Claim (v1).
- **Carga masiva:** pega muchos campos en texto, uno por línea:

  ```
  region: string! = us-east-1|us-west-2
  storageGB: integer!
  backup.enabled: boolean
  allowedCidrs: string[]
  ```

  `!` = obligatorio, `[]` = lista, `= a|b` = valores permitidos, `.` = objeto anidado.

Soporta Crossplane v2 (`Namespaced` y `Cluster`) y v1 (con claims).

Está en **español** ([xrdform.dev/es/](https://xrdform.dev/es/)) e **inglés** ([xrdform.dev](https://xrdform.dev)). Si tu navegador está en español te lleva a la versión en español, y puedes cambiar con el botón ES / EN.

## Privacidad

Todo corre en el navegador. Lo que escribes se guarda solo en el `localStorage` de tu navegador; no se envía a ningún servidor. Los detalles están en el aviso de privacidad del sitio ([xrdform.dev/es/#privacidad](https://xrdform.dev/es/#privacidad)).

## Desarrollo

Es un sitio estático, sin build: `index.html` (inglés), `es/index.html` (español), `app.css` y `app.js`. Para probarlo en local:

```bash
python3 -m http.server 8080
# abre http://localhost:8080
```

## Despliegue

Publicado con GitHub Pages en [xrdform.dev](https://xrdform.dev) (archivo `CNAME`).
