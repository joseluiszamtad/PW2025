//Arreglos o Arrays

//Creamos un arreglo de numeros
const numeros=[10,20,30,40,50];

console.log(numeros);    //Mostramos el contenido del arreglo en consola
console.table(numeros); //Mostramos el contenido del arreglo en un formato mas leible (tabla)

//arreglo de cadenas
const meses=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre'];
console.table(meses);

//Creamos un arreglo con distintos tipos de datos, puede tener numeros, cadenas, objetos, incluso otro arreglo dentro del arreglo
const arreglo=["Hola",10,true,"si",null,{nombre:"Naty",trabajo:"Docente"},[1,2,3]];

//Observa en la consola el contenido del arrglo
console.log(arreglo);

//ACCEDER A LOS VALORES DE UN ARREGLO
//accedemos a cada posicion del arreglo
console.log(numeros[0]);
console.log(numeros[1]);
console.log(numeros[2]);
console.log(numeros[3]);
console.log(numeros[4]);

//CONOCER LA EXTENSION DE UN ARREGLO con LENGTH
console.log(meses.length);