// ==========================
// DETALLES DEL JUEGO
// ==========================

document.addEventListener("DOMContentLoaded", async () => {

    await cargarDetalles();

    iniciarCarrito();

});

// ==========================
// CARGAR DETALLES
// ==========================

async function cargarDetalles() {

    const params = new URLSearchParams(window.location.search);

    const id = Number(params.get("id"));

    const juegos = await cargarJuegos();

    marcarEstrenos(juegos);

    const juego = juegos.find(j => j.id === id);

    const contenedor = document.getElementById("gameDetails");

    if (!contenedor) return;

    if (!juego) {

        contenedor.innerHTML = `

            <h2>

                Juego no encontrado

            </h2>

        `;

        return;

    }

    contenedor.innerHTML = `

        ${crearCabecera(juego)}

        ${crearDescripcion(juego)}

        ${crearRequisitos(juego)}

        ${crearGaleria(juego)}

    `;

    document.body.dataset.menuInicializado = "false";

    iniciarMenu();
    iniciarCarrito();
    iniciarTrailerDetalle();

}

// ==========================
// CABECERA
// ==========================

function crearCabecera(juego){

    return `

        <div class="details-container">

            <div class="details-header">

                <div class="details-cover-wrapper">

                    ${juego.nuevo ? `
                        <span class="badge-new">
                            NEW!!!
                        </span>
                    ` : ""}

                    <img

                        src="${juego.imagen}"

                        alt="${juego.titulo}"

                        class="details-cover"

                        onerror="this.src='images/placeholder.webp'">

                </div>

                <div class="details-info">

                    <h2 class="details-title">

                        ${juego.titulo}

                    </h2>

                    ${crearMeta(juego)}

                    ${crearBotones(juego)}

                </div>

            </div>

    `;

}

// ==========================
// INFORMACIÓN
// ==========================

function crearMeta(juego){

    return `

        <div class="details-meta">

            <div class="meta-item">

                <div class="meta-label">

                    Plataforma

                </div>

                <div class="meta-value">

                    ${juego.plataforma}

                </div>

            </div>

            <div class="meta-item">

                <div class="meta-label">

                    Año

                </div>

                <div class="meta-value">

                    ${juego.anio}

                </div>

            </div>

            <div class="meta-item">

                <div class="meta-label">

                    Tamaño

                </div>

                <div class="meta-value">

                    📦 ${juego.tamano}

                </div>

            </div>

            <div class="meta-item">

                <div class="meta-label">

                    Precio

                </div>

                <div class="meta-value">

                    💰 ${juego.precio}

                </div>

            </div>

            <div class="meta-item">

                <div class="meta-label">

                    Update

                </div>

                <div class="meta-value">

                    ${juego.update}

                </div>

            </div>


            <div class="meta-item meta-actions">


                <li class="submenu">

                <img
                    id="img-carrito"
                    class="img-cart"
                    src="images/otras/carrito-de-compras.svg"
                    alt="car">

                <span id="contador-carrito">0</span>

                <div id="carrito">

                    <!-- Encabezado fijo -->

                    <table class="carrito-head">

                        <thead>

                            <tr>

                                <th>Imagen</th>
                                <th>Juego</th>
                                <th>Tamaño</th>
                                <th>Precio</th>
                                <th></th>

                            </tr>

                        </thead>

                    </table>

                    <!-- Solo esta parte hace scroll -->

                    <div class="carrito-lista">

                        <table id="lista-carrito">

                            <tbody id="tabla-carrito">

                            </tbody>

                        </table>

                    </div>

                    <table class="carrito-footer">

                        <tbody>

                            <tr>

                                <td>

                                    <a
                                        href="#"
                                        id="vaciar-carrito"
                                        class="btn-4">

                                        Vaciar

                                    </a>

                                </td>

                                <td class="footer-total">

                                    TOTAL:

                                </td>

                                <td class="footer-tamano">

                                    📦
                                    <span id="total-tamano">
                                        0 GB
                                    </span>

                                </td>

                                <td class="footer-precio">

                                    💰
                                    <span id="total-precio">
                                        0 Cup
                                    </span>

                                </td>

                                <td></td>

                            </tr>

                        </tbody>

                    </table>

                    <!-- ENVÍO A DOMICILIO -->

    <div class="carrito-envio">

        <p class="carrito-envio-titulo">
            ENVÍO A DOMICILIO?
        </p>

        <div class="carrito-envio-opciones">

            <label>
                <input
                    type="radio"
                    name="envio-domicilio"
                    id="envio-domicilio-si"
                    value="si">
                SÍ
            </label>

            <label>
                <input
                    type="radio"
                    name="envio-domicilio"
                    id="envio-domicilio-no"
                    value="no"
                    checked>
                NO
            </label>

        </div>

        <!-- DATOS DEL DOMICILIO -->

        <div
            id="datos-domicilio"
            class="datos-domicilio"
            hidden>

            <div class="campo-domicilio">

                <label for="nombre-domicilio">
                    Nombre:
                </label>

                <input
                    type="text"
                    id="nombre-domicilio"
                    placeholder="Nombre del cliente">

            </div>

            <div class="campo-domicilio">

                <label for="direccion-domicilio">
                    Dirección:
                </label>

                <textarea
                    id="direccion-domicilio"
                    placeholder="Dirección de entrega"
                    rows="2"></textarea>

            </div>

            <div class="campo-domicilio">

                <label for="telefono-domicilio">
                    Teléfono:
                </label>

                <input
                    type="tel"
                    id="telefono-domicilio"
                    placeholder="Teléfono de contacto">

            </div>

            <p class="aviso-costo-domicilio">
                * EL ENVÍO A DOMICILIO TIENE COSTO ADICIONAL *
            </p>

        </div>

    </div>

                     <!-- BOTÓN WHATSAPP -->

                    <div class="carrito-whatsapp">

                        <button
                            type="button"
                            id="enviar-whatsapp"
                            class="btn-whatsapp">

                            📲 ENVIAR A WHATSAPP

                        </button>

                    </div>

                </div>

            </li>

            </div>


        </div>

    `;

}

// ==========================
// BOTONES
// ==========================

function crearBotones(juego){

    return `

        <div class="btn-group">

            <a href="index.html"
            class="btn-2 btn-inicio"
                   aria-label="Inicio"
                   title="INICIO">

                    <svg xmlns="http://www.w3.org/2000/svg"
                         viewBox="0 0 24 24"
                         aria-hidden="true">

                        <path fill="currentColor"
                              d="M12 2 0 12h3.5v10h6v-7h5v7h6V12H24L12 2z"/>

                    </svg>

            </a>
        

            <a
                href="#"
                class="btn-2 trailer-detalle" aria-label="ver trailer" title="Ver Trailer"
                data-titulo="${juego.titulo}">

                TRAILER

            </a>

            <a
                href="#"
                class="agregar-carrito btn-3" aria-label="Agregar al Carrito" title="Agregar al Carrito"
                data-id="${juego.id}">

                LISTAR

            </a>

            

        </div>

    `;

}

// ==========================
// DESCRIPCIÓN
// ==========================


function obtenerNombresGeneros(genero) {

    const NOMBRES_GENEROS = {
        ACT: "Acción",
        ADV: "Aventura",
        ARC: "Arcade",
        RPG: "RPG",
        BOARD: "Juego de mesa",
        BTU: "Beat 'em up",
        CAS: "Casual",
        CITY: "Construcción de ciudades",
        FAM: "Familiar",
        FGT: "Pelea",
        FPS: "Disparos en 1ra persona",
        HNS: "Hack and slash",
        HOR: "Terror",
        IND: "Indie",
        JRPG: "RPG japonés",
        MV: "Metroidvania",
        MUSOU: "Musou",
        OW: "Mundo abierto",
        PLAT: "Plataformas",
        PUZ: "Puzles",
        RACE: "Carreras",
        CARDS: "Cartas",
        ROGL: "Roguelike",
        RHY: "Ritmo",
        RTS: "Estrategia en tiempo real",
        STR: "Estrategia",
        RUN: "Runner",
        SB: "Sandbox",
        SURVH: "Survival horror",
        SHMUP: "Shoot 'em up",
        SIM: "Simulación",
        SPORT: "Deportes",
        STL: "Sigilo",
        SURV: "Supervivencia",
        TD: "Defensa de torres",
        TPS: "Disparos en 3ra persona",
        SL: "Soulslike",
        VN: "Novela visual",
        DL: "Tipo Diablo",
        TAC: "Táctico",
        CF: "Ciencia-Ficción",
        NADV: "Aventura narrativa",
        COOP: "Coperativo",
        MOBA: "MOBA",
        PORT: "Port",
        EMU: "Emulado",
        HV: "Hypervisor"
        
    };

    return String(genero || "")
        .split("/")
        .map(g => g.trim().toUpperCase())
        .filter(Boolean)
        .map(g => NOMBRES_GENEROS[g] || g)
        .join(" / ") || "---";

}



function crearDescripcion(juego){

    return `

        <div class="details-description">

            <h2>
                Género
            </h2>

            <p>
                ${obtenerNombresGeneros(juego.genero)}
            </p>

        </div>

        <div class="details-description">

            <h2>
                Descripción
            </h2>

            <p>
                ${juego.descripcion}
            </p>

        </div>

        <div class="details-description">

            <h2>
                Incluye
            </h2>

            <p>
                ${juego.incluye}
            </p>

        </div>

    `;

}


// ==========================
// REQUISITOS
// ==========================

function crearRequisitos(juego){

    const requisitos = [

        ["SO", juego.SO],

        ["Procesador", juego.Procesador],

        ["RAM", juego.RAM],

        ["Gráficos", juego.Gráficos],

        ["DirectX", juego.DirectX],

        ["Notas Adicionales", juego.notas]

    ];

    return `

        <div class="details-description">

            <h2>

                Requisitos del Sistema

            </h2>

            ${requisitos.map(([titulo, valor]) => `

                <div class="req-line">

                    <span class="req-title">

                        ${titulo}:

                    </span>

                    <span class="req-value">

                        ${valor || "-"}

                    </span>

                </div>

            `).join("")}

        </div>

    `;

}

// ==========================
// GALERÍA
// ==========================

function crearGaleria(juego){

    return `

        <div class="details-description">

            <h2>

                Imágenes

            </h2>

            <div class="galeria">

                ${crearImagenes(juego)}

            </div>

        </div>

        </div>

    `;

}

// ==========================
// IMÁGENES
// ==========================

function crearImagenes(juego){

    if(!juego.imagenes || !juego.imagenes.length){

        return `

            <p>

                No hay imágenes disponibles.

            </p>

        `;

    }

    return juego.imagenes.map(img=>`

        <div class="caja">

            <img

                src="${img}"

                alt="${juego.titulo}"

                loading="lazy"

                onerror="this.style.display='none'">

        </div>

    `).join("");

}


// ==========================
// TRAILER DETALLE
// ==========================

function iniciarTrailerDetalle() {

    const boton = document.querySelector(".trailer-detalle");

    if (!boton) return;

    boton.addEventListener("click", abrirTrailerDetalle);

}

function abrirTrailerDetalle(e) {

    e.preventDefault();

    const titulo = e.currentTarget.dataset.titulo;

    if (!titulo) return;

    const busqueda = encodeURIComponent(`${titulo} trailer`);

    window.open(
        `https://www.youtube.com/results?search_query=${busqueda}`,
        "_blank"
    );

}