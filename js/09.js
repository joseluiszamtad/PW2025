//METODOS DE OBJETOS

//Definimos OBJETOS
const producto= {
    nombreProducto: "Monitor 20 pulgadas",
    precio:300,
    disponible:true
}

//Para congelar el objeto y no permita agregar mas propiedades utiliza la funcion freeze
Object.freeze(producto);

//Object.freeze: No PERMITE MODIFICAR, ELIMINAR, o AGREGAR una  propiedad.
producto.imagen='imagen.jpg';     //en esta linea intentamos agregar otra propiedad
producto.precio='Nuevo precio';

console.log(producto);           //observa en la consola que la prpiedad imagen NO SE AGREGo

//Object.seal: NO PERMITE Eliminar un propiedad o AGREGAR una nueva
//Pero SI permite modificar una propiedad existente.
//Definimos otro objeto llamado producto2
const producto2= {
    nombreProducto: "Monitor 20 pulgadas",
    precio:300,
    disponible:true
}

Object.seal(producto2);
producto2.precio='NUEVO PRECIO';
delete producto2.precio       //intentamos borar la propiedad precio
console.log(producto2);       //observa en consola que solo permitio modificar el valor de la propiedad.