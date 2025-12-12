//Creamos un Object Constructor
function Cliente(nombre,apellido){
    this.nombre=nombre;
    this.apellido=apellido;
}

//creamos un prototype, esta funcion la podran utilizar todos los objetos creados de cliente
//Esta funcion prototipo permitirá enviar un mensaje con los valores del cliente en un formato
//definido por nosotros.
Cliente.prototype.formatearCliente=function(){
    return `El Cliente ${this.nombre} ${this.apellido}`;
}
//Instanciamos objetos
const cliente=new Cliente('Naty', 'Juarez');
const cliente2=new Cliente('Juan', 'Perez');

//2do ejemplo: Creamos un object constructor llamado Producto
function Producto(nombre, precio){
    this.nombre=nombre;
    this.precio=precio;
}

Producto.prototype.formatearProducto=function(){
    return `El Producto ${this.nombre} tiene un precio de: ${this.precio}`;
}

const producto=new Producto('Mouse inalambrico','350');
const producto2=new Producto('Teclado', '600');

//aplicacmos el prototipo a los objetos.
console.log(cliente.formatearCliente());
console.log(cliente2.formatearCliente());

console.log(producto.formatearProducto());
console.log(producto2.formatearProducto());
