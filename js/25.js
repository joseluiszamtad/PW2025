//promise en JavaScript
// Crear una nueva promesa llamada usuarioAutenticado

const usuarioAutenticado = new Promise((resolve, reject) => {
  const auth=true;

   // Simular una autenticacion de usuario
   if (auth) {
      resolve('Usuario Autenticado'); // Cumplida - el promise se cumple
    } else {
      reject('No se pudo iniciar sesión.'); // Rechazada - el promise no se cumplio
    }
  });

// Usar la promesa
//En los promises exiten 3 valores:
//pending (pendiente): no se ha completado.
//fulfilled (cumplida/resuelta): La operación se completó exitosamente y la promesa tiene un valor resultante.
//rejected (rechazada): La operación falló y la promesa tiene una razón (error) que indica por qué falló.

usuarioAutenticado
  .then((mensaje) => {    //el parametro mensaje recibe lo que contiene el resolve, en este caso el mensaje  'usuario autenticado'
    console.log('Éxito:', mensaje); // Manejar el éxito
  })
  .catch((error) => {   //el cath recibe lo que contiene el reject, es decir el error que pueda generar la promesa
    console.error('Fracaso:', error); // Manejar el error
  });