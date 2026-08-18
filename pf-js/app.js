//?En JavaScript, las variables son contenedores que almacenan datos. Se pueden declarar utilizando las palabras reservadas var, let o const. La elección de cuál usar depende del alcance y la mutabilidad que se desee para la variable.
//?En java script hay 3  formas de declarar variables
//?Existe una forma que ya no se recomienda usar, que es con la palabra reservada var, ya que tiene un alcance global y puede generar problemas en el código.
//?La segunda forma es con la palabra reservada let, que tiene un alcance de bloque y es más segura de usar.
//?La tercera forma es con la palabra reservada const, que también tiene un alcance de bloque y se utiliza para declarar variables que no van a cambiar su valor.

//?Ejemplo:
var nombre = "Juan"; // No recomendado
let edad = 30; // Recomendado
const PI = 3.14; // Recomendado    

console.log(nombre);
console.log(edad);
console.log(PI);

//?Las variables declaradas con var pueden ser redeclaradas y reasignadas, mientras que las variables declaradas con let solo pueden ser reasignadas y las variables declaradas con const no pueden ser ni redeclaradas ni reasignadas.
//? let nombreVariable = "Pedro"; // Se puede reasignar
//?El operador = se conoce como operador de asignación y se utiliza para asignar un valor a una variable. Por ejemplo, en la línea let edad = 30;, estamos asignando el valor 30 a la variable edad.

let nombrevariable = "Pedro"; // tipo de dato string
console.log(nombrevariable); // Imprime "Pedro"

const birthYear = 1990; // tipo de dato number
console.log(birthYear); // Imprime 1990

nombrevariable = "Alexander"; // Reasignando el valor de la variable nombrevariable
console.log(nombrevariable); // Imprime "Alexander"

//seccion de prueba

// Concatenar: Nos permite unir dos o más cadenas de texto en una sola. En JavaScript, podemos concatenar cadenas utilizando el operador + o utilizando plantillas literales (template literals) con backticks (`).

console.log("Hola soy " + nombre + " y estoy en gen con " + nombrevariable + " naci en el año " +  birthYear); // Concatenación con el operador +