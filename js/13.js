//Mas METODOS para arreglos

const meses=['Enero','Febrero','Marzo','Abril','Mayo'];

//Creamos un arreglo de objetos
const carrito=[
    {nombre:'Monitor 20 Pulgadas', precio:500},
    {nombre:'Television 50 pulgadas', precio:8000},
    {nombre:'Tableta 9 Pulgadas', precio:5000},
    {nombre:'Celular', precio:7000},
    {nombre:'Bocinas', precio:500},
    {nombre:'Laptop', precio:21000},
];

//FOR EACH - Utilizado para acceder a cada elemento del arreglo
meses.forEach(function(mes){     //creamos una funcion con un parametro llamado mes, quien recibe cada valor del arreglo
    console.log(mes); 
});

//Para verificar si un elemento se encuentra en el arreglo:
meses.forEach(function(mes){
    if (mes=='Marzo'){
        console.log('Marzo si existe');
    }
});

//INCLUDES
//Para verificar si un elemento existe o no en un arreglo, tambien puedes utilizar INCLUDES se crea una variable resultado, y le asignamos el
// meses.includes(´Marzo') quien determinara si se encuentra la cadena especificada en el arreglo
let resultado=meses.includes('Marzo');

//verifica el resultado en la consola - se enviara un TRUE o FALSE console.log(resultado);
//includes NO funciona para buscar un valor en un objeto
let resultado2=carrito.includes('Celular');
console.log(resultado2);             //observa que arroja un false a pesar de que el valor si se encuentra en el arreglo de objetos

//SOME ideal para buscar valores en arreglo de objetos
let resultado3=carrito.some(function(producto){
    return producto.nombre==='Celular'
});
console.log(resultado3);
//Conclusion:
  //Para arreglo planos USE Includes
  //Para arreglos de objetos USE Some

//Metodo REDUCE
//Permitira realizar el calculo del TOTAL de mi carrito de compras

resultado=carrito.reduce(function(total, producto){
    return resultado + producto.precio
},0);                             //el 0 indica que a partir del elemento con posicion 0 empezara a sumar
console.log(resultado);

//Metodo FILTER
//Permitre filtrar lo que se desea obtener de un objeto o elemento
//Filtra los productos, y muestra aquellos cuyo precio sea mayor a 800
resultado=carrito.filter(function(producto){
    return producto.precio>800
});
console.table(resultado);

//Muestra todos los productos que son Celulares
resultado=carrito.filter(function(producto){
    return producto.nombre=='Celular'
});
console.table(resultado);

//Muestra todos los productos que NO son celulares
resultado=carrito.filter(function(producto){
    return producto.nombre!=='Celular'
});
console.table(resultado);