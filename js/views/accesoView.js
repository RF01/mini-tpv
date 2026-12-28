/*
  MICRO-BLOQUE 2 — Controlador de Acceso (UD3: DOM + RegExp + Eventos W3C + BOM)

  TODO 1: Importa guardarCajero desde '../services/storageService.js'
          (recuerda: ruta relativa explícita con ../ y extensión .js obligatoria).

  TODO 2: Captura los 3 elementos del DOM con document.getElementById:
          - form-acceso
          - input-cajero
          - mensaje-error

  TODO 3: Define la expresión regular alfanumérica: /^[a-zA-Z0-9]+$/

  TODO 4: Añade un addEventListener('submit', (event) => { ... }) al formulario:
          - Llama a event.preventDefault() lo primero.
          - Obtén el valor limpio del input (.value.trim()).
          - Valida con regex.test(valor):
            * Si NO es válido: pinta un mensaje claro en mensajeError.textContent (cero alert()).
            * Si ES válido: vacía mensajeError.textContent, llama a guardarCajero(valor)
              y navega a './views/panel.html' con window.location.href.
*/
import { guardarCajero } from "../services/storageService.js";

const acceso = document.getElementById('form-acceso');
const cajero = document.getElementById('input-cajero');
const mesaje = document.getElementById('mensaje-error');

const REGLA = /^[a-zA-Z0-9]+$/;

acceso.addEventListener('submit', (event) =>{
        event.preventDefault();
        let valor = cajero.value.trim()
        let valido = REGLA.test(valor);
        if( !valido){
                mesaje.textContent=`Error valor no válido`;
        }else{
                mesaje.textContent='';
                guardarCajero(valor);
                window.location.href='./views/panel.html'
        }

})