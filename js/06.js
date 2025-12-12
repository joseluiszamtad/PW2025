//OBJETOS EN JAVASCRIPT

//Aqui declaramos 3 variables y le asignamos valor
const nombreProducto="Monitor 20 Pulgadas";
const precio=300;
const disponible=true;

//declaracion de un objeto.
//El objeto tiene 3 propiedades con sus valores. Asi en lugar de tener 3 variables, solo tendriamos un objeto con 3 propiedades
const producto= {
    nombreProducto: "Monitor 20 pulgadas",
    precio:300,
    disponible:true
}

//Mostramos en consola el objeto producto
console.log(producto)

//Para acceder a una propiedad del objeto. Escribe el NombreObjeto.NombrePropiedad
console.log(producto.precio);
console.log(producto.nombreProducto);
console.log(producto.disponible);

//Otra forma de acceder a una propiedad del objeto es:
console.log(producto["precio"]);