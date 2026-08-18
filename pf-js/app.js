/**
 * Prompt:
 * 1. Hay que asignar su uso a una variable para luego poder usar el valor que ingresó el usuario.
 * 1.2. Usar el valor inmediatamente
 * !Importante
 * 1. No se recomienda su uso en aplicaciones en producción
 * 2. Bloquea el código, esto quiere decir que el código que este debajo de donde escribimos  el uso de prompt no se va a ejecutar, hasta que el usuario ingrese algo.
 * 3. No se puede personalizar
 * 4. Todo lo quie ingres en promt es un string
 */

/**const  edad = prompt("Ingresa tu edad:");
const nombre = prompt ("Ingresa tu nombre");
console.log(edad);
console.log("Hola soy" + nombre + "y tengo" + edad + "años");
alert("Hola soy" + nombre + "y tengo" + edad + "años")*/

const serie = prompt ("Ingresa tu serie favorita:");
const personaje = prompt ("Ingresa tu personaje favorito:");
const razon = prompt ("Describe brevemente porque lo es:");
console.log("Tu serie favorita es" + serie + "\n y tu personaje favorito" + personaje + "\n porque te" + razon);
alert("Tu serie favorita es" + serie + "y tu personaje favorito" + personaje + "porque" + razon);
