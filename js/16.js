
/*METODOS DE PROPIEDAD */

const reproductor={
    reproducir: function (id) {
        console.log(`Reproduciendo canción con el ID: ${id}`);
    },
    pausar:function(){
        console.log('Pausando...');
    }
}
reproductor.reproducir(3840); //invocacion del metodo reproducir
reproductor.pausar();   //invocacion del metodo pausar
reproductor.borrarCancion=function(id){     
    console.log(`Elimando canción: ${id}`);
}
reproductor.borrarCancion(20);             //invocacion del metodo borrarCancion