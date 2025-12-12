//creamos un arreglo de numeros
const numeros=[10,20,30,40,50];
console.table(numeros);         //muestra el contenido del arreglo en un formato mas leible

//arreglo de cadenas
const meses=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre'];
console.table(meses);

//METODOS PARA LOS ARRAYS

// Metodo PUSH - Agrega elementos al arreglo al FINAL
numeros.push(60,70,80);
console.table(numeros)        //Observa que se han agregado elementos al arreglo

//Metodo UNSHIFT - Agrega elementos al INICIO del arreglo
numeros.unshift(-10,-20,-30);
console.table(numeros)

//Metodo POP para ELIMINAR elementos
meses.pop();             //elimina el ultimo elemento del arreglo
meses.shift();           //elimin el primeri elemento del arreglo
console.table(meses);

//Eliminar un elemento especifico
meses.splice(2,1);       //elimina a partir de la posicion 2, 1 elemento
console.table(meses);

//Rest Operator o Spread Operator :Esta tecnica permite definir un nuevo arreglo a partir de uno existente y agregar nuevo elementos al nuevo arreglo, para no //modificar el original

//crea un nuevo arreglo, a partir del arreglo meses y agrega un elemento mas al final del arreglo.
const nuevoArreglo=[...meses,'Octubre'];

//crea un nuevo arreglo, a partir del arregloo meses, y agrega un elemento al inicio del nuevo arreglo
const nuevoArreglo2=['Octubre',...meses,];

console.log(nuevoArreglo);
console.log(nuevoArreglo2);