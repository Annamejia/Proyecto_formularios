const formulario = document.querySelector("#formulario");
const resultado = document.querySelector("#resultado");

// Guardar datos del formulario
formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const datos = new FormData(formulario);
    let mascota = {};

    // Validar y construir objeto
    for (let [campo, valor] of datos.entries()) {

        // La fotografía llega como archivo: se guarda solo su nombre.
        if (valor instanceof File) {
            mascota[campo] = valor.name || "Sin fotografía";
            continue;
        }

        if (valor.trim() === "") {
            alert(`El campo ${campo} está vacío`);
            return;
        }
        mascota[campo] = valor;
    }

    // FormData solo incluye una casilla si está marcada.
    mascota.acepta = datos.has("acepta") ? "Sí" : "No";

    // Guardar en localStorage
    localStorage.setItem("mascota", JSON.stringify(mascota));

    // Mostrar información actualizada
    mostrarDatos();
});

// Función para mostrar los datos guardados
function mostrarDatos() {
    let mascota = JSON.parse(localStorage.getItem("mascota"));

    resultado.innerHTML = "";

    if (mascota) {
        for (let campo in mascota) {
            resultado.innerHTML += `
                <tr>
                    <td>${campo}</td>
                    <td>${mascota[campo]}</td>
                </tr>
            `;
        }
    }
}

// Mostrar datos al cargar la página
mostrarDatos();
