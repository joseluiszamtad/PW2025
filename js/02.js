//Strings o Cadenas de Textos
const producto='Monitor de 20"';               //puedes utilizar comillas dobles o sencillas, pero si utilizas comilla doble en tu cadena, usa comilla sencilla
const producto2=String("Monitor 30 pulgadas"); //Se crea una cadena utilizando un constructor
const producto3=new String('Monitor 50 pulgadas'); //se crea un objeto de tipo string o cadena.

//Observa los valores que se muestran en consola de cada variable string
console.log(producto);
console.log(producto2);
console.log(producto3);

//Observa los tipos de datos de cada cadena de texto con la funcion **typeof**.
console.log(typeof producto);
console.log(typeof producto2);
console.log(typeof producto3);

//FUNCIONES DE CADENAS DE TEXTO: length, include, indexof
const producto4='Aprendiendo Javascript en programacion Web';
const producto5='Mouse inalambrico';

//length: Obtiene la extención de una cadena
console.log(producto4.length); //muestra en consola la extencion de la cadena

//IndexOf: Obtiene la posicion en la que se encuentra algun texto que estemos buscando
console.log(producto4.indexOf('Javascript'));

//Include: Retorna true o False, si encuentra o no una cadena
console.log(producto4.includes('Javascript'));
console.log(producto4.includes('Tablet'));