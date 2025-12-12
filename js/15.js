function sumar(n1,n2){        //Definicion de una funcion llamada sumar
    return n1+n2;            //La funcion retornara el resultado de la suma de n1+n2
}

const resultado=sumar(2,3);    //Se invoca la funcion pasandole los valores 2 y 3
console.log(resultado);        //Mostramo en la consola el resultado de la invocacion

/*Segundo Ejemplo */
let total=0;
function agregarCarrito(precio){  //Definicion de la funcion agregarCarrito
    return total+=precio;        //la funcion retorna el resultado de la suma de total y precio
}

function calcularImpuesto(total){
    return 1.15*total;
}

total=agregarCarrito(200);   //Invocaciones de la funcion agregarCarrito
total=agregarCarrito(400);
total=agregarCarrito(600);

console.log(total);        //Mostramos en consola el total calculado

//Invocamos la funcion CalcularImpuesto, y el resultado que devuelve se asigna a la variable totalAPagar
const totalAPagar=calcularImpuesto(total);

//Mostramos en consola el Total a Pagar
console.log(`El total a pagar con impuestos es de: $${totalAPagar}`);