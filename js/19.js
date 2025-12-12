const reservacion={
    nombre:'Naty',
    apellido: 'Juarez',
    total: 5000,
    pagado: false,
    informacion: function(){
        console.log(`El cliente ${this.nombre} reservo y su cantidad a pagar es de ${this.total}`);
    }
}

//invocamos la funcion informacion del objeto reservacion
reservacion.informacion();
const reservacion2={
   nombre:'Angelica',
   apellido: 'Rodriguez',
   total: 8000,
   pagado: false,
   informacion: function(){
       console.log(`El cliente ${this.nombre} reservo y su cantidad a pagar es de ${this.total}`);
   }
}
reservacion2.informacion();
