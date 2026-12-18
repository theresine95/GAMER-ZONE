
// ============================================
// GAMER ZONE - SISTEMA CENTRALIZADO DE PRECIOS
// ============================================

// ============================================
// CONFIGURACIÓN DE TARIFAS
// ============================================

// IMPORTANTE:
// "hasta" es un límite EXCLUSIVO.
// Ejemplo: hasta 5 significa menos de 5 GB.
//
// Para añadir categorías nuevas, agrega otra línea.
// Para cambiar precios, modifica únicamente "precio".

const TARIFAS_JUEGOS = [

    { etiqueta: "De 0 MB a 999 MB", hasta: 1, precio: 50 },

    { etiqueta: "De 1 GB a 9.99 GB", hasta: 10, precio: 100 },

    { etiqueta: "De 10 GB a 19.99 GB", hasta: 20, precio: 150 },

    { etiqueta: "De 20 GB a 39.99 GB", hasta: 40, precio: 200 },

    { etiqueta: "De 40 GB a 59.99 GB", hasta: 60, precio: 300 },

    { etiqueta: "De 60 GB a 99.99 GB", hasta: 100, precio: 400 },

    { etiqueta: "100 GB o más", hasta: Infinity, precio: 500 },

];


// ============================================
// CONVERTIR TAMAÑO A GB
// ============================================

function convertirTamanoPrecio(tamano) {

    if (!tamano) return null;

    const coincidencia = String(tamano)
        .trim()
        .replace(",", ".")
        .match(/^(\d+(?:\.\d+)?)\s*(MB|GB|TB)$/i);

    if (!coincidencia) return null;

    const valor = Number(coincidencia[1]);

    const unidad = coincidencia[2].toUpperCase();

    if (unidad === "MB") {
        return valor / 1024;
    }

    if (unidad === "GB") {
        return valor;
    }

    if (unidad === "TB") {
        return valor * 1024;
    }

    return null;

}


// ============================================
// CALCULAR PRECIO DE CADA JUEGO
// ============================================

function calcularPrecioJuego(juego) {

    // Los Hypervisor conservan su precio original
    if (
        String(juego.categoria || "").toLowerCase() === "hypervisor"
    ) {
        return juego.precio;
    }

    // Obtener tamaño en GB
    const gb = convertirTamanoPrecio(juego.tamano);

    // Si el tamaño no es válido, conservar el precio original
    if (gb === null) {
        return juego.precio || "---";
    }

    // Buscar la tarifa correspondiente
    const tarifa = TARIFAS_JUEGOS.find(
        t => gb < t.hasta
    );

    // Evitar errores si no existe una tarifa
    if (!tarifa) {
        return juego.precio || "---";
    }

    return `${tarifa.precio} Cup`;

}


// ============================================
// MOSTRAR TARIFAS EN EL MENÚ INFORMACIÓN
// ============================================


function renderizarTablaPrecios() {

    const contenedor = document.getElementById(
        "tabla-precios-juegos"
    );

    if (!contenedor) return;

    // Eliminar únicamente las tarifas dinámicas anteriores
    contenedor.querySelectorAll(".tarifa-juego").forEach(
        elemento => elemento.remove()
    );

    // Generar las nuevas tarifas de videojuegos
    const tarifasHTML = TARIFAS_JUEGOS.map(tarifa => `

        <li class="menu-item tarifa-juego">

            <span>• ${tarifa.etiqueta}</span>

            <span>${tarifa.precio} Cup</span>

        </li>

    `).join("");

    // Insertar las tarifas de videojuegos al principio
    contenedor.insertAdjacentHTML(
        "afterbegin",
        tarifasHTML
    );

}

