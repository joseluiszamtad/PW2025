const carrito=[
    {nombre:'Monitor 20 Pulgadas', precio:500},
    {nombre:'Television 50 pulgadas', precio:8000},
    {nombre:'Tableta 9 Pulgadas', precio:5000},
    {nombre:'Celular', precio:7000},
    {nombre:'Bocinas', precio:500},
    {nombre:'Laptop', precio:21000},
];

//ForEach
carrito.forEach(producto=>console.log(producto.nombre));

//Map
const arreglo=carrito.map(producto=> producto.nombre);
console.log(arreglo);