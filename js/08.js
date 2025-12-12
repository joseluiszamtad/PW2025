//Para acceder a los objetos se realizaba de esta manera:
//Definimos Objetos
const producto= {
    nombreProducto: "Monitor 20 pulgadas",
    precio:300,
    disponible:true
}

//Accedemos a la propiedad: con la forma anterior para obtener el valor de una propiedad de un objeto
//se asigna a una variable = el valor de la propiedad de un objeto
const precioProducto=producto.precio;       //producto que es el nombre del objeto . nombre de la propiedad
const nombreProducto=producto.nombreProducto;

//Mostramos en consola las variables que reciben el valor de las propiedades
console.log(precioProducto);
console.log(nombreProducto);

//DESTRUCTURING de Objetos

//La desestructuración en JavaScript es una sintaxis especial para extraer valores de arrays u 
// objetos y asignarlos a variables en una sola instrucción.
// Creamos un 2do objeto
const producto2= {
    nombreProductos: "Monitor 20 pulgadas",
    precio:400,
    disponible:false
}

//Destructuring
// Accedemos con destructuring
//observa que escribimos menos codigo, y ademas los nombres de las variables que van a recibir el valor de la propiedad
//debe ser el mismo nombre que el de la propiedad cuando se creo el ojeto

const {precio, nombreProductos}=producto2;   //con destructuring
console.log(precio);                          //visualiza en consola los valores de las propiedades.
console.log(nombreProductos);