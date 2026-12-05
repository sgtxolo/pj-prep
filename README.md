# PJ·PREP · Examen previo Especialista en Policía Judicial

App web (sin instalación ni servidor) para preparar el examen previo del Curso de Especialista en Policía Judicial (temario de abril de 2025).

## Qué incluye
- **Temario subrayado** por colores (método Prefortia):
  - naranja: palabras destacables
  - verde: autoridades y cargos
  - azul: plazos
  - rosa: acciones
  - subrayado rojo: palabras clave
  - lila: artículos
  - dorado: "lo que cae", es decir, el fragmento que responde a alguna pregunta
  - también puedes subrayar tú mismo (✍️).
- **5 preguntas tipo test por página**, con 4 opciones cada una. Al responder:
  - la opción marcada se pone en verde si aciertas y en rojo si fallas;
  - la respuesta correcta aparece resaltada;
  - se muestran el artículo (lila), el párrafo del temario (rojo) y una explicación (gris);
  - un botón te lleva a la página del temario.
- **Modos de test**:
  - por página;
  - por tema;
  - simulacro de examen, que resta 1/3 por fallo;
  - las que más fallas;
  - las nuevas;
  - las dominadas;
  - las marcadas;
  - las "cae seguro".
- **Estadísticas**: aciertos y fallos por pregunta y por tema, racha diaria e historial de sesiones. Todo se guarda en el propio dispositivo (localStorage).
- **Esquemas y cuadros** por tema.
- **Plazos y autoridades**, con buscador y test flash.
- **Narración**: lectura en voz alta del temario, las preguntas y las explicaciones, pensada para estudiar con el móvil.
- Funciona **sin conexión** después de la primera visita (PWA). Se puede "Añadir a pantalla de inicio".

## ⚠️ Aviso importante sobre el contenido
El temario original indica que su contenido es de **uso restringido al personal de la Guardia Civil** y prohíbe su difusión a terceros. Esta app contiene el texto del temario en `data/temario.js` y citas literales en las preguntas, por eso:
- **Sube el repositorio como PRIVADO** en GitHub.
- No compartas el enlace público de GitHub Pages. Si activas Pages en un repositorio privado, hace falta un plan de GitHub que lo permita (Pro/Team). Si no lo tienes, usa la app en local (ver abajo).
- El PDF original **no** se incluye. Puedes cargarlo tú desde *Ajustes → Cargar PDF*: se guarda solo en tu navegador y sirve para ver la página original.

## Subirla a GitHub (sin usar la consola)
**Opción A: web**
1. Entra en github.com, pulsa **New repository**, ponle un nombre (p. ej. `pj-prep`), elige **Private** y pulsa **Create**.
2. Pulsa **uploading an existing file** y arrastra **todo el contenido** de la carpeta `PJTENI` (las carpetas `css`, `data`, `img` y `js` y los archivos `index.html`, `sw.js`, `manifest.webmanifest` y `README.md`).
3. Pulsa **Commit changes**.
4. Para publicarla: ve a **Settings → Pages → Source: Deploy from a branch → main / (root)** y pulsa **Save**. A los 1-2 minutos tendrás la URL `https://TU_USUARIO.github.io/pj-prep/`.

**Opción B: GitHub Desktop**
1. Instala GitHub Desktop.
2. Ve a **File → Add local repository** y elige la carpeta `PJTENI`. Cuando te ofrezca crear el repositorio, acepta.
3. Pulsa **Publish repository** y marca *Keep this code private*.

## Usarla en local (sin GitHub)
Abre `index.html` con el navegador. Si el navegador bloquea algo al abrir el archivo directamente, sirve la carpeta con cualquier servidor estático. Por ejemplo, la extensión *Live Server* de VS Code.

## Estructura
```
index.html            Interfaz
css/app.css           Estilo
js/app.js             Motor: rutas, test, estadísticas, subrayado, voz
data/temario.js       Texto del temario por página
data/esquemas.js      Esquemas, plazos y autoridades de los temas 1-2
data/esq/tNN.js       Esquemas, plazos y autoridades de los temas 3-13
data/preguntas/tNN.js Preguntas por tema y página
```
Formato de cada pregunta:
```
[nivel, enunciado, [A, B, C, D], índiceCorrecto, artículo, cita, explicación]
```
`nivel` va de 1 a 3: 3 significa "cae seguro".
