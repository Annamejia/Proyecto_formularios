const formulario = document.querySelector("#formulario");
const resultado = document.querySelector("#resultado");

// El evento submit se ejecuta al enviar el formulario.
// preventDefault() evita que la página se recargue antes de procesar los datos.
formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const datos = new FormData(formulario);
    const aprendiz = {};

    // Recorre los pares nombre/valor recibidos del formulario.
    for (const [campo, valor] of datos.entries()) {
        if (valor.trim() === "") {
            alert(`El campo ${campo} está vacío`);
            return;
        }
        aprendiz[campo] = valor;
    }

    // Los radios sin seleccionar no aparecen en FormData, así que se validan aparte.
    if (!datos.has("jornada")) {
        alert("El campo jornada está vacío");
        return;
    }

    // FormData solo incluye una casilla si está marcada.
    aprendiz.acepta = datos.has("acepta") ? "Sí" : "No";

    // localStorage guarda texto; JSON permite guardar y recuperar objetos.
    localStorage.setItem("aprendiz", JSON.stringify(aprendiz));

    mostrarAprendiz(aprendiz);
});

function mostrarAprendiz(aprendiz) {
    resultado.innerHTML = "";

    for (const campo in aprendiz) {
        resultado.innerHTML += `<p>${campo}: ${aprendiz[campo]}</p>`;
    }
}

// Al abrir o actualizar la página, muestra el último registro guardado.
const aprendizGuardado = localStorage.getItem("aprendiz");

if (aprendizGuardado) {
    mostrarAprendiz(JSON.parse(aprendizGuardado));
}
