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