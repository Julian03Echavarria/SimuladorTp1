class Pelicula {
  constructor(id, titulo, desc, año, puntaje) {
    this.id = id;
    this.titulo = titulo;
    this.desc = desc;
    this.año = año;
    this.puntaje = puntaje;
  }

  descPelicula() {
    return (
      "#" +
      this.id +
      " - " +
      this.titulo +
      " - " +
      this.desc +
      " - " +
      this.año +
      " - " +
      this.puntaje +
      " Estrellas "
    );
  }

  getTitulo() {
    return this.titulo;
  }

  getId() {
    return this.id;
  }

  getPuntaje() {
    return this.puntaje;
  }

  setPuntaje(nuevoPuntaje) {
    this.puntaje = nuevoPuntaje;
  }
}

let arregloPelicula = new Array();
arregloPelicula.push(
  new Pelicula(
    1,
    "Karate Kid",
    "Pelicula de Karate, donde un niño se enfreta a sus bullys",
    1984,
    10
  )
);
arregloPelicula.push(
  new Pelicula(
    2,
    "Rambo",
    "Pelicula de un Soldado, interpretado por Stallone",
    1982,
    6
  )
);
arregloPelicula.push(
  new Pelicula(
    3,
    "Terminator",
    "Pelicula de ciencia ficcion, donde un Robot viaja al pasado",
    1984,
    8
  )
);

let respuesta = true;

while (respuesta != ("salir", 4) && respuesta) {
  respuesta = mostrarMenu();
}

//Menu principal

function mostrarMenu() {
  let respuesta = prompt(
    "Que accion desea realizar? \n 1) Ver las peliculas disponibles \n 2) Asignar un puntaje distinto \n 3) Ordenar las peliculas por puntaje \n 4) Salir"
  );

  if (respuesta == "1") {
    alert("Las peliculas son: " + mostrarPeliculasDisponibles());
  } else if (respuesta == "2") {
    cambiarPuntaje();
  } else if (respuesta == "3") {
    alert(
      "Las peliculas ordenadas por puntaje son: " +
        "\n" +
        peliculasOrdenadasPuntaje()
    );
  }

  return respuesta;
}
//Funcion para mostrar las peliculas disponibles en la base
function mostrarPeliculasDisponibles() {
  let peliculasBase = arregloPelicula.sort((a, b) => a.id - b.id);

  let disponibles = "";
  for (let i = 0; i < peliculasBase.length; i++) {
    disponibles += "\n" + peliculasBase[i].descPelicula();
  }
  return disponibles;
}

//funcion que cambia el puntaje de la pelicula seleccionada

function cambiarPuntaje() {
  let Pelicula = prompt("Ingrese el Id de la pelicula a cambiar puntaje");
  let indice = buscarPelicula(Pelicula);

  if (indice >= 0) {
    let nuevoPuntaje = parseInt(prompt("Ingrese un nuevo Puntaje"));
    arregloPelicula[indice].setPuntaje(nuevoPuntaje);
    alert("Ahora la lista es: \n " + mostrarPeliculasDisponibles());
  } else {
    alert("No ingresaste un Id existente");
  }
}

//Funcion que busca el id

function buscarPelicula(id) {
  let i = 0;
  while (i < arregloPelicula.length) {
    if (arregloPelicula[i].getId() == id) {
      return i;
    }
    i++;
  }
  return;
}

// Funcion que ordena las peliculas

function peliculasOrdenadasPuntaje() {
  let peliculasOrdenadas = arregloPelicula.sort(
    (a, b) => b.puntaje - a.puntaje
  );

  let resultado = "";
  for (let i = 0; i < peliculasOrdenadas.length; i++) {
    resultado += peliculasOrdenadas[i].descPelicula() + "\n";
  }
  return resultado;
}

/*function peliculasOrdenadasPuntaje() {
  let peliculasOrdenadas = arregloPelicula.sort((puntaje1, puntaje2) => {
    return puntaje1.puntaje - puntaje2.puntaje;
  });

  return peliculasOrdenadas;
}
*/
