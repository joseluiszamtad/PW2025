//concatenacion de cadenas
const nombre='Naty Juarez';
const email='licnaty.mina@gmail.com';

//concatenacion
console.log(nombre+email);       //concatenamos con el operador +
console.log(nombre + " "+ email); //concatenamos con el operador +, agregando un espacio en blanco entre cadenas.
console.log("Nombre Cliente: "+ nombre +" Email: "+ email);
//template Strings - Strings Literals
  console.log(`Nombre Cliente: ${nombre} Email: ${email}`); //observa que se muestra igual que la linea anterior
//cuando inicias escribiens con ${} JS sabe que se trata de una variable.
//El Template Strings se utiliza mas que la concatenacion.
