/**
 * Condicionales
 * Series de condiciones para que algo suceda
 * 
 * En programación para el manejo de estas condiciones tenemos
 * !El bloque if else
 * ?bloque if pregunta por una condicion en caso de que esta condicion sea verdadera ejecuta un bloque de código, en de falso no ejecuta nada
 * ?Else maneja la ejecución del código en caso negativo
 * 
 * *Lo que se coloca dentro del if, debe ser algo que genere un valor True o Flase (tipo de dato boolean)
 * 
 * 
 */
/* convertir de texto a número
!Importante
Si se trata de convertir algo que no es un número como resultado obtendremos NaN (Not a Number)
*/
const birthYear = prompt ("Ingresa tu fecha de nacimiento");
let edad = 2026 - birthYear
console.log(edad)

/**
 * todo: Operadores lógicos
 * Sirven para hacer operaciones cuyo resultado es Verdadero o Flaso
 * ==  el simbolo de igualdad en programación
 * Mayor que >
 * 2>1==verdadero
 * 1>2==falso
 * 0>0==falso
 * 
 * Menor que <
 * 2<1 == falso
 * 3<5 == verdadero
 * 2<2 == falso
 * 
 * Comparador de Igualdad 
 * 2==2==verdadero
 * 3==1==falso
 * 
 * Diferente de !-
 * 5 !- 4 == True
 * 5 !- 5 == False
 * 99 !- 100 == True
 * 
 * Negacion (not)!
 * !Verdadero == False
 * !Falso == Verdadero
 * 
 * AND && Es un operador que devuelve
 * ?Verdadero solo si ambos lados de la expresion son Verdaderos
 * ?Si un lado es Falso todo el resultado se vuelve Falso
 * Verdadero && Verdadero == Verdadero
 * Verdadero && Falso == Falso
 * Falso && Verdadero == Falso
 * 
 * age >= 6 && age <= 12
 * age 7 == Verdadero
 * age 15 == Falso
 * age 5 == Falso
 * 
 * OR || Es un operador que devuelve 
 * ?Falso si ambos lados de la expresión son falsos 
 * ?Si un lado de la expresión es Verdadero devuelve Verdadero
 * Verdadero || Falso == Verdadero
 * Falso || Verdadero == Verdadero
 * Falso || Falso == Falso
 * 
 * age > 20 || age <100
 * age 101 == verdadero
 * age 18 == verdadero
 * 
 */


/**
 * Dentro de los parentesis va la condicion que se va a evaluar
 * Dentro de las llaves va el código que se va a ejecutar en caso de que la condicion sea Verdadero
 * 
 * ? else if 
 */
if (edad  >= 18){
    alert ("¡Felicidades, eres mayor de edad!");
}
else if (edad >= 6){
    alert("Estás en la primaria, aún falta mucho");
}
else if ( edad <=5) {
    alert ( "¿Como llegaste aquí?");
}
else if ( edad >= 15){
    alert ("Termina la prepa y vuelve aquí");
}
else {
    alert ("Jijo mano, vuelve cuando seas grande :(");
}