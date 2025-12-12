//OBJETO MATH en JS
let resultado;         //definimos una variable llama resultado con let

resultado= Math.PI;     //se asigna a la variable resultado el valor de la funcion PI
console.log(resultado);  //Mostramos en consola la variable resultado

resultado=Math.round(2.1); //redondea el numero
console.log(resultado);

resultado=Math.ceil(2.1); //redondea el numero hacia rriba
console.log(resultado);

resultado=Math.floor(2.9); //redondea el numero hacia abajo
console.log(resultado);

resultado=Math.sqrt(144); //obtiene la raiz cuadrada
console.log(resultado);

resultado=Math.abs(-200); //obtiene el valor absoluto
console.log(resultado);

resultado=Math.min(3,5,1,8,2,10); //obtiene el valor minimo de la lista
console.log(resultado);

resultado=Math.max(3,5,1,8,2,10); //obtiene el valor maximo de la lista
console.log(resultado);

resultado=Math.random(); //obtiene un numero aleatorio
console.log(resultado);

//Uso de varias funciones en una sola linea
resultado=Math.floor(Math.random()*30);
console.log(resultado);