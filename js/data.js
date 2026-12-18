// ==========================
// DATOS GLOBALES
// ==========================

// Todos los juegos del JSON
let juegos = [];

// Juegos que se están mostrando actualmente
// (Todos, Hypervisor, Estrenos, etc.)
let juegosActuales = [];

// ==========================
// CARGAR JUEGOS
// ==========================

async function cargarJuegos() {

    if (juegos.length) return juegos;

    const res = await fetch("games.json");

    juegos = await res.json();

    juegos.forEach(juego => {

    juego.precio = calcularPrecioJuego(juego);

});
    
    
   
juegos.sort((a, b) => {
    const nombreImagen = juego =>
        (juego.imagen || "")
            .split("/")
            .pop()
            .replace(/\.webp$/i, "");

    return nombreImagen(a).localeCompare(
        nombreImagen(b),
        "es",
        { sensitivity: "base" }
    );
});



    // Al iniciar, el catálogo visible es el completo
    juegosActuales = [...juegos];

    return juegos;

}

// ==========================
// OBTENER CATÁLOGO ACTUAL
// ==========================

function obtenerJuegosActuales() {

    return juegosActuales;

}

// ==========================
// CAMBIAR CATÁLOGO ACTUAL
// ==========================

function establecerJuegosActuales(lista) {

    juegosActuales = [...lista];

}

// ==========================
// RESTABLECER CATÁLOGO
// ==========================

function restablecerCatalogo() {

    juegosActuales = [...juegos];

}