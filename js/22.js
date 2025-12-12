//Clases
//Recomendacion el nombre de la clase que inicie en mayuscula

class Producto{
    constructor(nombre,precio){
        this.nombre=nombre;
        this.precio=precio;
    }
    //Agregamos metodos a la clase
    formatearProducto(){
        return `El Producto ${this.nombre} tiene un precio de: ${this.precio}`;
    }
    obtenerPrecio(){
        return `El Precio del producto es: ${this.precio}`;
    }
}

const producto1=new Producto('Mouse inalambrico','350');
const producto2=new Producto('Teclado', '600');

console.log(producto1.formatearProducto());
console.log(producto2.obtenerPrecio());
