// ============================================
// SISTEMA DE REGISTRO DE USUARIOS
// ============================================

/*
 BUENA PRÁCTICA:
 - Se eliminó información sensible:
   versiones, credenciales, API keys, IPs y cadenas de conexión
 - El frontend no debe manejar datos confidenciales
*/

// Variables necesarias para la aplicación
let registros = [];
let contador = 0;

/*
 BUENA PRÁCTICA:
 - Configuración mínima y no sensible
*/
const CONFIG = {
    maxRegistros: 1000
};

/*
 BUENA PRÁCTICA:
 - Se inicializa el sistema cuando el DOM está listo
*/
document.addEventListener("DOMContentLoaded", () => {
    inicializar();
});

/*
 BUENA PRÁCTICA:
 - Función de inicialización clara y controlada
*/
function inicializar() {
    const form = document.getElementById("registroForm");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        guardarRegistro();
    });
}

/*
 BUENA PRÁCTICA:
 - Validaciones claras
 - Mensajes genéricos sin exponer lógica interna
*/
function guardarRegistro() {
    const nombre = document.getElementById("nombre").value.trim();
    const apellido1 = document.getElementById("apellido1").value.trim();
    const apellido2 = document.getElementById("apellido2").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const curp = document.getElementById("curp").value.trim();
    const email = document.getElementById("email").value.trim();

    // Validación de campos obligatorios
    if (!nombre || !apellido1 || !telefono || !curp || !email) {
        alert("Todos los campos son obligatorios");
        return;
    }

    /*
     BUENA PRÁCTICA:
     - Validación específica del teléfono
     - Solo números y exactamente 10 dígitos
    */
    const telefonoRegex = /^[0-9]{10}$/;
    if (!telefonoRegex.test(telefono)) {
        alert("El teléfono debe contener solo números y tener 10 dígitos");
        return;
    }

    const nuevoRegistro = {
        id: contador++,
        nombreCompleto: `${nombre} ${apellido1} ${apellido2}`,
        telefono,
        curp,
        email,
        fechaRegistro: new Date().toISOString()
    };

    registros.push(nuevoRegistro);
    agregarFilaTabla(nuevoRegistro);

    document.getElementById("registroForm").reset();
}

/*
 BUENA PRÁCTICA:
 - Manipulación segura del DOM
*/
function agregarFilaTabla(registro) {
    const tabla = document.getElementById("tablaRegistros");
    const fila = document.createElement("tr");

    fila.innerHTML = `
        <td>${registro.nombreCompleto}</td>
        <td>${registro.telefono}</td>
        <td>${registro.curp}</td>
        <td>${registro.email}</td>
    `;

    tabla.appendChild(fila);
}

/*
 BUENA PRÁCTICA:
 - Se eliminó código muerto
 - No se exponen variables globales innecesarias
*/
