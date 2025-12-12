//Object Literal
//Creacion del objeto miproducto
const miproducto={
    nombre:'Tablet',
    precio: 500
}
//Creacion del objeto miproducto2
const miproducto2={
    nombre:'Tablet',
    precio: 500
}
//Creacion del objeto miproducto3
const miproducto3={
    nombre:'Tablet',
    precio: 500
}
console.log(miproducto);
console.log(miproducto2);
console.log(miproducto3);
//Object Constructor
function Producto(nombre,precio){
    this.nombre=nombre;
    this.precio=precio;
}

//Creacion de objetos usando el constructor Producto
const producto2= new Producto('Monitor de 50"', 800);
const producto3=new Producto('Laptop', 3000);
const producto4=new Producto('Mouse inalambrico', 350);

console.log(producto2);
console.log(producto3);
console.log(producto4);
