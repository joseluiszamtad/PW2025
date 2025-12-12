
const numero1=20;
const numero3=30;

console.log(numero1);

try {
    // Código que podría generar un error
  // Por ejemplo, intentar acceder a una variable no definida
    console.log(numero2);
    
} catch (error) {
    // Código que se ejecuta si ocurre un error en el bloque try
    console.log(error);
}
console.log(numero3);
