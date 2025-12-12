//clase Producto
class Producto{
    constructor(nombre,precio){
        this.nombre=nombre;
        this.precio=precio;
    }
    //se agrega un metodo
    formatearProducto(){
        return `El Producto ${this.nombre} tiene un precio de: ${this.precio}`;
    }
    obtenerPrecio(){
        return `El Precio del producto es: ${this.precio}`;
    }
}
//Instanciamos 2 objetos
const producto1=new Producto('Mouse inalambrico','350');
const producto2=new Producto('Teclado', '600');

//Herencia
class Libro extends Producto{
    constructor(nombre,precio,isbn){
        super(nombre,precio);       //llamar al constructor de la clase padre. y se heredan el atributo nombre y precio
        this.isbn=isbn;
    }
    //Redefinimos el metodo formatearProducto
    formatearProducto(){
        return `${super.formatearProducto()} y su ISBN es ${this.isbn}`;
    }
}

//Instanciamos un objeto con la subclase libro
const libro=new Libro('JavaScript la Revolución',450, '1245ERD4985');

//MOSTRAMOS EN CONSOLA el objeto creado, aplicando el metodo formatearProducto
console.log(libro.formatearProducto());
