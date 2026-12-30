# Diario de Errores y Chuleta Anti-Bloqueos (DWEC — UD1 + UD2 + UD3)

Este archivo recoge **tus fallos reales** hasta ahora. No son un problema: cada fallo que cazas aquí es un punto asegurado en el examen presencial.

---

## 1. Errores cazados por tema

### UD1 — HTML, CSS y Rutas
| Lo que pasó | Por qué falló | Regla para recordar |
| :--- | :--- | :--- |
| `<link>` con `src` o sin `./` | `link` usa `href` (con `src` no carga CSS ni avisa). | CSS → `<link rel="stylesheet" href="./css/styles.css">` (o `../` desde `/views`). |
| `404` al probar `import('./js/...')` desde `views/panel.html` | `./` parte de la carpeta de la página actual (`/views`). | Desde `/views/`, siempre subir un nivel con **`../`** (es **ruta relativa**, no absoluta; así funciona también en GitHub Pages). |
| `flex: auto` en `body` no centraba | `flex` es para los *hijos*, no para activar el contenedor. | En el padre: `display: flex; justify-content: center; align-items: center;`. |
| Comentario HTML `<!-- ... </body> ... -->` roto por Live Server | Live Server inyecta su script en el primer `</body>` que encuentra. | Borrar comentarios `TODO` al terminar y dejar `<!DOCTYPE html>` en la línea 1. |

### UD2 — Clases ES6, Tipos y Web Storage
| Lo que pasó | Por qué falló | Regla para recordar |
| :--- | :--- | :--- |
| `function calcularSubtotal()` dentro de `class` | En clases ES6 nunca se escribe `function` delante de un método. | Escribir directamente: `calcularSubtotal() { ... }`. |
| Guardar en `sessionStorage` y leer en `localStorage` | Son dos almacenes distintos; nunca coincidirán. | Turno/carrito → `sessionStorage`. Histórico permanente → `localStorage`. |
| `JSON.parse(getItem(...))` antes del `if` | Si viene `null` o vacío puede fallar. | 1) `const datos = ...getItem(...)` → 2) `if (datos !== null)` → 3) `return JSON.parse(datos)`. |
| `new Producto({ nombre: ... }, new Producto(...))` | Un array lleva `[ ]`, y el constructor espera argumentos sueltos, no un `{}`. | `const lista = [ new Producto(1, "Café", 1.85), new Producto(2, "Tostada", 2.40) ];` |

### UD3 — DOM, Eventos W3C y BOM
| Lo que pasó | Por qué falló | Regla para recordar |
| :--- | :--- | :--- |
| `const REGLA = "/^[a-zA-Z0-9]+$/"` + `RegExp.REGLA.test(...)` | Con comillas es un `string`, no una `RegExp`. | Sin comillas: `const REGLA = /^[a-zA-Z0-9]+$/;` y luego `REGLA.test(valor)`. |
| `window.location.href = '../index.html'` fuera del `if` | Se ejecuta siempre, aunque sí haya cajero. | Usa `if (cajero === null) { window.location.href = '../index.html'; } else { ... }`. |
| `lista.createElement('button')` | `createElement` solo existe en `document`, no en un `div`. | Siempre `const btn = document.createElement('button');`. |
| `prod.nombre = document.createElement('li')` | Sobrescribe el dato `"Café"` del objeto producto. | Guarda cada etiqueta nueva en su propia variable (`const li = ...`). |
| `lista.textContent = ...` y `lista.appendChild()` vacío | El texto y el evento van en el botón nuevo, y ese botón se pasa a `appendChild`. | 1) `const btn = document.createElement('button')` → 2) `btn.textContent = ...` → 3) `btn.addEventListener(...)` → 4) `lista.appendChild(btn)`. |
| `btn.addEventListener('click', agregarAlCarrito(prod))` | Los `()` ejecutan la función al momento de pintar, no al hacer clic. | Envuélvelo en flecha: `btn.addEventListener('click', () => agregarAlCarrito(prod))`. |
| Crear `arrayCarrito = []` y meter `carrito` dentro | `obtenerCarrito()` **ya devuelve un array**. | `const carrito = obtenerCarrito();` → `carrito.push(prod);` → `guardarCarrito(carrito);`. |
| `document.getElementById('#lista-carrito')` devolvió `null` | `getElementById` NO lleva `#` (solo `querySelector` lleva `#`). | `getElementById('lista-carrito')` sin `#`, o `querySelector('#lista-carrito')` con `#`. |
| `listaCarrito.removeChild()` falló | `removeChild(hijo)` exige un hijo concreto; para vaciar todo no sirve. | Vaciar todo → `padre.replaceChildren()`. Borrar 1 hijo → `hijo.remove()`. |
| Confundir `onclick="..."` en HTML con `fn()` en JS | En HTML se prohíbe `onclick` por separación W3C y porque en `type="module"` las funciones son privadas (daría `ReferenceError`). | Cero JS en HTML: siempre `addEventListener` desde tu archivo `.js`. |

---

## 2. Protocolo rápido cuando te bloquees (4 pasos)

1. **Para 2 minutos y divide el bloque:** nunca intentes escribir 4 funciones seguidas sin probar. Escribe **1 sola cosa** (ej. solo la guardia de sesión), guarda y pruébala en el navegador.
2. **Mira la pestaña Console (F12) primero:** el navegador casi siempre te dice la línea exacta y el motivo (`is not a function`, `Cannot read properties of null`).
3. **Aplica la receta fija de 5 pasos del DOM (siempre en este orden):**
   1. `contenedor.replaceChildren();` *(vaciar)*
   2. `for (const item of array) {` *(recorrer)*
   3. `const el = document.createElement('etiqueta');` *(crear en `document`)*
   4. `el.textContent = '...';` y `el.addEventListener('evento', () => ...);` *(rellenar y dar vida)*
   5. `contenedor.appendChild(el);` *(insertar: siempre `PADRE.appendChild(HIJO)`)*
4. **No te castigues por equivocarte:** programar sin autocompletado después de haberlo tenido encendido siempre cuesta los primeros días. Cada bloqueo resuelto hoy es memoria muscular que ya no se te olvida.
