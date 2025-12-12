//Definimos los objetos: Producto y medidas
const producto= {
    nombreProducto: "Monitor 20 pulgadas",
    precio:300,
    disponible:true
}

const medidas= {
    peso: "1 kg",
    medida:"1m"
}

//Unimos dos objetos
const nuevoProducto = {...producto,...medidas};

console.log(nuevoProducto);  //visualizamos en consola el nuevo objeto.