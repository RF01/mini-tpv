/*
  MICRO-BLOQUE 3 — Modelo ES6 puro (UD2: CERO DOM, CERO Storage)

  TODO 1: Crea y exporta la clase Producto: export class Producto { ... }
  TODO 2: Define el constructor(id, nombre, precio, cantidad = 1):
          - this.id       -> usa parseInt(id, 10)       (entero, siempre base 10)
          - this.nombre   -> guarda nombre tal cual
          - this.precio   -> usa parseFloat(precio)     (decimal, NUNCA parseInt)
          - this.cantidad -> usa parseInt(cantidad, 10) (entero, siempre base 10)
  TODO 3: Crea el método calcularSubtotal() que devuelva this.precio * this.cantidad.
*/
export class Producto{
  
  constructor(id , nombre, precio, cantidad = 1){
    this.id = parseInt(id, 10);
    this.nombre = nombre;
    this.precio = parseFloat(precio);
    this.cantidad = parseInt(cantidad, 10);
    
  }

  calcularSubtotal(){
      return this.precio * this.cantidad;
    }
  
}