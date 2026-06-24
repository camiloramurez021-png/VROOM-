/**
 * @file script.js
 * @description Gestión de eventos de DOM e integraciones asíncronas vía Fetch
 * @author Anderson Ramirez
 */

// Alternar visibilidad de las diferentes secciones del SPA
function mostrarSeccion(seccionId) {
    const secciones = document.querySelectorAll('.seccion');
    secciones.forEach(sec => sec.classList.add('oculto'));
    
    const seccionActiva = document.getElementById(seccionId);
    if (seccionActiva) {
        seccionActiva.classList.remove('oculto');
    }
    // Si se abre la reserva, cargar el cliente
    if (seccionId === 'reserva') {
        cargarClienteReserva();
    }
}

// Control básico de credenciales
async function login() {
    const correo = document.getElementById('loginUser').value.trim();
    const contrasena = document.getElementById('loginPass').value;
    
    if (!correo || !contrasena) {
        alert("Por favor, digite sus credenciales de acceso.");
        return;
    }

    try {
        const respuesta = await fetch('/api/clientes/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ correo, contrasena })
        });

        const resultado = await respuesta.json();

        if (respuesta.ok) {
            localStorage.setItem('id_cliente', resultado.usuario.id_cliente);
            alert(`¡Ingreso Exitoso! Bienvenido de nuevo a V-ROOM, ${resultado.usuario.nombre.toUpperCase()}.`);
            
            // Opcional: Ocultar el formulario o redirigir tras loguearse
            document.getElementById('loginUser').value = "";
            document.getElementById('loginPass').value = "";
            mostrarSeccion('busqueda'); 
        } else {
            // Muestra el error exacto (si no existe el correo o la clave no coincide)
            alert(`Error de autenticación: ${resultado.mensaje}`);
        }
    } catch (error) {
        console.error("Error en la conexión con el servidor:", error);
        alert("No se pudo conectar con el servidor de autenticación.");
    }
}

// Inserción asíncrona real en la tabla 'cliente' de MySQL
async function registrar() {
    const nombre = document.getElementById('regUser').value.trim();
    const correo = document.getElementById('regEmail').value.trim();
    const telefono = document.getElementById('regPhone').value.trim();
    const cedula = document.getElementById('regCedula').value.trim();
    const contrasena = document.getElementById('regPass').value;

    if (!nombre || !correo || !cedula || !contrasena) {
        alert("Campos obligatorios pendientes por completar.");
        return;
    }

    try {
        const respuesta = await fetch('/api/clientes/registro', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                nombre:nombre,
                correo:correo, 
                telefono:telefono || null,
                cedula:Number(cedula),
                contrasena:contrasena
            })
        });

       const resultado = await respuesta.json();

        if (respuesta.ok) {
            alert(`¡Registro Exitoso! El huésped ${nombre} ha sido guardado en la base de datos.`);
            
            // Limpiamos los campos del formulario
            document.getElementById('regUser').value = "";
            document.getElementById('regEmail').value = "";
            document.getElementById('regPhone').value = "";
            document.getElementById('regCedula').value = "";
            document.getElementById('regPass').value = "";
            
            // Redireccionamos visualmente al Login
            mostrarSeccion('login');
        } else {
            // Si el backend responde con un error (ej. cédula duplicada), te dirá el motivo exacto aquí
            alert(`No se pudo registrar: ${resultado.mensaje}`);
        }
    } catch (error) {
        console.error("Falla de red o desconexión del servidor:", error);
        alert("Error de conexión: Asegúrate de que tu servidor Node.js esté corriendo.");
    }
}

// Extracción asíncrona real desde la tabla 'habitacion' de MySQL
async function renderizarHabitaciones() {
    const contenedor = document.getElementById('habitaciones');
    if (!contenedor) return;

    try {
        const respuesta = await fetch('http://localhost:3000/api/habitaciones');
        const listaHabitaciones = await respuesta.json();

        contenedor.innerHTML = '';

        if (listaHabitaciones.length === 0) {
            contenedor.innerHTML = '<p class="cargando-msg">No hay habitaciones configuradas en la base de datos.</p>';
            return;
        }

        listaHabitaciones.forEach(hab => {
            const articulo = document.createElement('article');
            articulo.className = 'room-card';
            
            // Inyección de datasets para el buscador instantáneo
            articulo.setAttribute('data-nombre', hab.tipo_habitacion);
            articulo.setAttribute('data-precio', hab.precio_noche);
            
            // Selección dinámica de recursos estáticos según la data devuelta por MySQL
            let rutaImagen = 'room.jpg';
            const tipoLower = hab.tipo_habitacion.toLowerCase();
            if (tipoLower.includes('sencilla')) rutaImagen = 'sencilla.jpg';
            if (tipoLower.includes('doble')) rutaImagen = 'doble1.jpg';
            if (tipoLower.includes('presidencial') || tipoLower.includes('penthouse')) rutaImagen = 'penthouse 1.jpg';

            articulo.innerHTML = `
                <img src="${rutaImagen}" alt="Habitación ${hab.tipo_habitacion}" class="room-img">
                <div class="room-info">
                    <h3>Habitación ${hab.tipo_habitacion} (N° ${hab.numero_habitacion})</h3>
                    <p>Estado: <strong>${hab.estado}</strong></p>
                    <span class="room-price">$${Number(hab.precio_noche).toLocaleString('es-CO')} / Noche</span>
                    <button class="btn-reserve" onclick="reservar(
                    '${hab.tipo_habitacion}', 
                    ${hab.id_habitacion},
                    ${hab.id_habitacion}
                    )">Reservar
                    </button>
                </div>
            `;
            contenedor.appendChild(articulo);
        });

    } catch (error) {
        console.error('Error al pintar la UI:', error);
        contenedor.innerHTML = '<p class="error-msg">Error crítico al conectar con la API interna de Node.js.</p>';
    }
}

// Filtro sobre elementos ya inyectados
function filtrarHabitaciones() {
    const busquedaTexto = document.getElementById('buscador').value.toLowerCase().trim();
    const precioMaximo = parseFloat(document.getElementById('precioMax').value) || Infinity;
    
    const tarjetas = document.querySelectorAll('.room-card');

    tarjetas.forEach(tarjeta => {
        const nombre = tarjeta.getAttribute('data-nombre').toLowerCase();
        const precio = parseFloat(tarjeta.getAttribute('data-precio')) || 0;

        if (nombre.includes(busquedaTexto) && precio <= precioMaximo) {
            tarjeta.style.display = "flex"; 
        } else {
            tarjeta.style.display = "none";
        }
    });
}

function reservar(tipo, id) {
    // Llenar automáticamente el formulario
    document.getElementById('idHabitacion').value = id;
    // Ir a la sección de reservas
    mostrarSeccion('reserva');
    alert(`Has seleccionado la habitación ${tipo}.`);
}

function cargarClienteReserva() {
    const idCliente = localStorage.getItem('id_cliente');
    if (idCliente) {
        document.getElementById('idCliente').value = idCliente;
    }
}

function agregarComentario() {
    const texto = document.getElementById('comentarioTexto').value.trim();
    const tipo = document.getElementById('tipoComentario').value;
    const lista = document.getElementById('listaComentarios');

    if (!texto) {
        alert("Escribe una descripción coherente antes de enviar.");
        return;
    }

    const nuevoLI = document.createElement('li');
    nuevoLI.innerHTML = `<strong>[${tipo}]</strong>: ${texto}`;
    lista.insertBefore(nuevoLI, lista.firstChild);
    document.getElementById('comentarioTexto').value = "";
}

async function crearReserva() {
    const id_cliente = document.getElementById('idCliente').value;
    const id_habitacion = document.getElementById('idHabitacion').value;
    const fecha_ingreso = document.getElementById('fechaIngreso').value;
    const fecha_salida = document.getElementById('fechaSalida').value;
    try {
        const respuesta =
            await fetch('/api/reservas/crear', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    id_cliente,
                    id_habitacion,
                    fecha_ingreso,
                    fecha_salida
                })
            });
        const resultado = await respuesta.json();
        console.log(resultado);
        if (respuesta.ok) {

    // Guardar id de la reserva para el pago
    document.getElementById('idReservaPago').value = resultado.id_reserva;
    alert(resultado.mensaje);
    // Abrir sección pagos
    mostrarSeccion('pagos');
}
    } catch(error) {
        console.error(error);alert('Error al crear la reserva.');
    }
}

async function realizarPago() {
    const id_reserva = document.getElementById('idReservaPago').value;
    const monto = document.getElementById('montoPago').value;
    const metodo_pago = document.getElementById('metodoPago').value;
    const fecha_pago = new Date().toISOString().split('T')[0];
    try {
        const respuesta =
            await fetch('/api/pagos/registrar', {
                method: 'POST',
                headers: {
                    'Content-Type':
                    'application/json'
                },
                body: JSON.stringify({
                    id_reserva,
                    fecha_pago,
                    monto,
                    metodo_pago
                })
            });
        const resultado = await respuesta.json();
        alert(resultado.mensaje);
    } catch(error) {
        console.error(error);
        alert('Error al registrar el pago.');
    }
}

async function cargarReporteReservas(){
    const respuesta = await fetch('/api/reportes/reservas');
    const datos = await respuesta.json();
    mostrarReporte(datos);
}


async function cargarReporteHabitaciones(){
    const respuesta = await fetch('/api/reportes/habitaciones');
     const datos = await respuesta.json();
    mostrarReporte(datos);
}

async function cargarReportePagos(){
    const respuesta = await fetch('/api/reportes/pagos');
    const datos = await respuesta.json();
    mostrarReporte(datos);
}

async function cargarReporteClientes(){
    const respuesta = await fetch('/api/reportes/clientes');
    const datos = await respuesta.json();
    mostrarReporte(datos);
}

function mostrarReporte(datos){
    let html =
    '<table border="1">';
    if(datos.length > 0){
        html += '<tr>';
        Object.keys(datos[0])
        .forEach(columna=>{
            html += `<th>${columna}</th>`;
        });
        html += '</tr>';

        datos.forEach(fila=>{
            html += '<tr>';
            Object.values(fila)
            .forEach(valor=>{
                html += `<td>${valor}</td>`;
            });
            html += '</tr>';
        });
    }

    html += '</table>';

    document.getElementById(
        'resultadoReporte'
    ).innerHTML = html;
}

// Carga inicializada apenas el árbol DOM está completamente estructurado
document.addEventListener('DOMContentLoaded', () => { 
    renderizarHabitaciones();
});