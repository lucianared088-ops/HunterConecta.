// ============================
// BOTÓN EXPLORAR
// ============================

const btnExplorar =
document.getElementById("btnExplorar");

btnExplorar.addEventListener("click", () => {

    document
    .getElementById("emprendimientos")
    .scrollIntoView({
        behavior: "smooth"
    });

});

// ============================
// PUBLICAR EMPRENDIMIENTO
// ============================

const publicarNegocio =
document.getElementById("publicarNegocio");

const listaNegocios =
document.getElementById("listaNegocios");

publicarNegocio.addEventListener("click", () => {

    const nombre =
    document.getElementById("nombreNegocio").value;

    const descripcion =
    document.getElementById("descripcionNegocio").value;

    const telefono =
    document.getElementById("telefonoNegocio").value;

    if(
        nombre === "" ||
        descripcion === "" ||
        telefono === ""
    ){

        alert(
            "Completa todos los campos."
        );

        return;
    }

    const tarjeta =
    document.createElement("div");

    tarjeta.classList.add(
        "tarjeta",
        "negocio"
    );

    tarjeta.innerHTML = `

        <i class="fa-solid fa-store icono"></i>

        <h3>${nombre}</h3>

        <p>${descripcion}</p>

        <button
        class="btn-contactar"
        data-telefono="${telefono}">

            Contactar

        </button>

    `;

    listaNegocios.appendChild(
        tarjeta
    );

    activarBotonesContacto();

    document.getElementById(
        "nombreNegocio"
    ).value = "";

    document.getElementById(
        "descripcionNegocio"
    ).value = "";

    document.getElementById(
        "telefonoNegocio"
    ).value = "";

    alert(
        "✅ Emprendimiento publicado."
    );

});

// ============================
// PUBLICAR REPORTE
// ============================

const publicarReporte =
document.getElementById(
    "publicarReporte"
);

const listaReportes =
document.getElementById(
    "listaReportes"
);

publicarReporte.addEventListener(
"click", () => {

    const titulo =
    document.getElementById(
        "tituloReporte"
    ).value;

    const contenido =
    document.getElementById(
        "contenidoReporte"
    ).value;

    if(
        titulo === "" ||
        contenido === ""
    ){

        alert(
            "Completa todos los campos."
        );

        return;
    }

    const reporte =
    document.createElement("div");

    reporte.classList.add(
        "tarjeta"
    );

    reporte.innerHTML = `

        <h3>${titulo}</h3>

        <p>${contenido}</p>

    `;

    listaReportes.appendChild(
        reporte
    );

    document.getElementById(
        "tituloReporte"
    ).value = "";

    document.getElementById(
        "contenidoReporte"
    ).value = "";

    alert(
        "📢 Reporte publicado."
    );

});

// ============================
// MODAL DE CONTACTO
// ============================

const modal =
document.getElementById("modal");

const cerrarModal =
document.getElementById(
    "cerrarModal"
);

const infoContacto =
document.getElementById(
    "infoContacto"
);

function activarBotonesContacto(){

    const botones =
    document.querySelectorAll(
        ".btn-contactar"
    );

    botones.forEach(boton => {

        boton.onclick = () => {

            const telefono =
            boton.dataset.telefono;

            const negocio =
            boton.parentElement
            .querySelector("h3")
            .textContent;

            infoContacto.innerHTML = `

                <strong>${negocio}</strong>
                <br><br>

                📞 ${telefono}
                <br><br>

                Gracias por apoyar
                los emprendimientos
                locales de Hunter.

            `;

            modal.style.display =
            "flex";

        };

    });

}

activarBotonesContacto();

cerrarModal.addEventListener(
"click", () => {

    modal.style.display =
    "none";

});

window.addEventListener(
"click", (e) => {

    if(e.target === modal){

        modal.style.display =
        "none";

    }

});

// ============================
// FORMULARIO CONTACTO
// ============================

const formulario =
document.querySelector(
    ".formulario"
);

formulario.addEventListener(
"submit", (e) => {

    e.preventDefault();

    alert(
        "✅ Mensaje enviado correctamente."
    );

    formulario.reset();

});

// ============================
// MENSAJE DE BIENVENIDA
// ============================

window.addEventListener(
"load", () => {

    setTimeout(() => {

        alert(
            "🌟 Bienvenido a Hunter Conecta"
        );

    }, 700);

});

// ============================
// EMPRENDIMIENTO DESTACADO
// ============================

const btnDestacado =
document.getElementById(
    "btnDestacado"
);

btnDestacado.addEventListener(
"click", () => {

    infoContacto.innerHTML = `

        <strong>Dulce Vida</strong>

        <br><br>

        🍰 Especialistas en
        tortas y postres
        artesanales.

        <br><br>

        📞 987654321

        <br><br>

        📍 Hunter, Arequipa

    `;

    modal.style.display =
    "flex";

});