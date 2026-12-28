/*
  MICRO-BLOQUE 2 — Servicio de Storage (UD2: CERO DOM aquí)
  Gestiona los datos de sesión y persistencia de la app.

  TODO 1: Exporta una función guardarCajero(nombre) que guarde el nombre
          en sessionStorage bajo la clave 'cajeroActivo' usando setItem.

  TODO 2: Exporta una función obtenerCajero() que lea 'cajeroActivo' de sessionStorage.
          - Comprueba explícitamente: if (cajero !== null) (nunca !cajero === null).
          - Si existe, devuélvelo; si no existe, devuelve null (o '').
*/


export function guardarCajero(nombre){
        sessionStorage.setItem( "cajeroActivo", nombre);

}
export function obtenerCajero(){
        const cajero = sessionStorage.getItem('cajeroActivo');
        if( cajero !== null){
                return cajero;
        }
        return null;
}


/*
  MICRO-BLOQUE 3 — Web Storage + JSON (UD2: CERO DOM aquí)
  Recuerda: localStorage y sessionStorage SOLO guardan texto (strings).
  Para guardar arrays/objetos: JSON.stringify(datos) al guardar y JSON.parse(texto) al leer.

  TODO 3: Exporta guardarCarrito(carrito):
          Guarda el array en sessionStorage con clave 'carritoActual' usando JSON.stringify.

  TODO 4: Exporta obtenerCarrito():
          Lee 'carritoActual' de sessionStorage.
          Si (datos !== null) devuelve JSON.parse(datos); si no, devuelve [].

  TODO 5: Exporta guardarHistorial(ventas):
          Guarda el array en localStorage con clave 'historialVentas' usando JSON.stringify.

  TODO 6: Exporta obtenerHistorial():
          Lee 'historialVentas' de localStorage.
          Si (datos !== null) devuelve JSON.parse(datos); si no, devuelve [].
*/
export function guardarCarrito(carrito){
        sessionStorage.setItem('carritoActual', JSON.stringify(carrito));

}

export function obtenerCarrito(){
        const datos = sessionStorage.getItem('carritoActual');
        if(datos !== null ){
                return JSON.parse(datos);
        }
        return [];
        
}
export function guardarHistorial(ventas){
        localStorage.setItem('historialVentas', JSON.stringify(ventas));
}

export function obtenerHistorial(){
        const datos = localStorage.getItem('historialVentas');
        if(datos !== null ){
                return JSON.parse(datos);
        }
        return [];
}