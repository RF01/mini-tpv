/*
  MICRO-BLOQUE 4 — Controlador del Panel: Guardia de sesión + Catálogo dinámico (UD3)

  TODO 1: Importa:
          - Producto desde '../models/Producto.js'
          - obtenerCajero, obtenerCarrito, guardarCarrito desde '../services/storageService.js'

  TODO 2: Guardia de sesión (BOM):
          - Llama a obtenerCajero().
          - Si es null, redirige a '../index.html' con window.location.href y haz return.
          - Si existe, pinta el nombre en el span #nombre-cajero usando textContent.

  TODO 3: Crea un array constante CATALOGO con 4 productos usando new Producto(...):
          Ej.: Café (1.85), Tostada (2.40), Zumo (2.95), Croissant (1.60).
          (Recuerda pasar precios decimales).

  TODO 4: Crea una función pintarCatalogo(productos) que:
          - Vacíe el contenedor #lista-catalogo (innerHTML = '' o replaceChildren()).
          - Recorra el array con for...of y para cada producto cree con document.createElement:
            * Un <button type="button" class="btn-producto">
            * Asigne su textContent con: `${prod.nombre} - ${prod.precio.toFixed(2)} €`
            * Añada un addEventListener('click', ...) que llame a agregarAlCarrito(prod)
            * Lo inserte en #lista-catalogo con appendChild.

  TODO 5: Crea una función sencilla agregarAlCarrito(producto) que por ahora:
          - Añada el producto a un array `let carrito = obtenerCarrito();`
          - Llame a guardarCarrito(carrito)
          - Muestre el carrito actualizado en una función pintarCarrito() muy básica
            (o pinta los <li> con createElement + textContent + appendChild en #lista-carrito
            y suma los precios en #total-carrito usando .toFixed(2)).

  TODO 6: Al cargar el archivo, llama a pintarCatalogo(CATALOGO) y pintarCarrito().
*/
