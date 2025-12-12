
const sumar= function(n1,n2){
    console.log(n1+n2);
}

sumar(7,560);  /*Invocacionn del metodo sumar*/
const sumar2= (n1,n2)=>console.log(n1+n2);

sumar2(7,560);       //invoca el arrow function, y muestralo en consola
                    //observa que el resultado es lo mismo pero con menos código

//Crearemos un 2do arrow Function, cuya estructura general es la siguiente:
/*const aprendiendo=()=>{

}*/

const aprendiendo=(tecnologia)=>{
    console.log(`Aprendiendo ${tecnologia}`);
}
aprendiendo('JavaScript');
const meses=['Enero','Febrero','Marzo','Abril','Mayo'];

const carrito=[
    {nombre:'Monitor 20 Pulgadas', precio:500},
    {nombre:'Television 50 pulgadas', precio:8000},
    {nombre:'Tableta 9 Pulgadas', precio:5000},
    {nombre:'Celular', precio:7000},
    {nombre:'Bocinas', precio:500},
    {nombre:'Laptop', precio:21000},
];

//Paso1: Convertimos en Arrowfuntion el forEach
//Si solo tienes un parametro, puedes eliminar los parentesis del parametro
//De la misma manera, si solo hay una instruccion en el cuerpo de la funcion puede eliminar las llaves

let resultado;
meses.forEach(mes=>console.log(mes));
console.log(resultado);

//Paso2: Covierte el en ArrowFunction lo siguiente
meses.forEach(mes=>{
    if (mes=='Marzo'){
        console.log('Marzo si existe');
    }
});

//Si tenemos un return en una funcion, al convertirlo en arrow Function si solo tiene una linea de retorno, el return se omite, al igual que las llaves de cuerpo
//de la funcion
let resultado3=carrito.some(producto=> producto.nombre==='Celular');
console.log(resultado3);

//Recuerda que en esta funcion tienes 2 parametro en la funcion, NO SE OMITEN los parentesis
resultado=carrito.reduce((total, producto)=>resultado + producto.precio,0);
console.log(resultado);

resultado=carrito.filter(producto=> producto.precio>800);
console.table(resultado);

resultado=carrito.filter(producto=>producto.nombre=='Celular');
console.table(resultado);

resultado=carrito.filter(producto=>producto.nombre!=='Celular');
console.table(resultado);

//Si comparas el codigo podras notar que habra menos codigo
// ya que su sintaxis es mas corta
