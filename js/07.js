//Creamos un objeto con 3 propiedades con sus valores
const producto= {
    nombreProducto: "Monitor 20 pulgadas",
    precio:300,
    disponible:true
}

//Agregar nuevas propiedades
producto.imagen='imagen.jpg';  //si la propiedad no existen en el objeto JS la agrega
console.log(producto);        //Visualiza los valores del objeto, y veras la que se acaba de agregar

//Eliminar propiedades: Usa delete para eliminar una propiedad
delete producto.disponible;
console.log(producto);
