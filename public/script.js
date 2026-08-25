/**
 * @file script.js
 * @description Gestión de eventos de DOM e integraciones asíncronas vía Fetch
 * @author Anderson Ramirez
 */

let precioHabitacionSeleccionada = 0;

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
        
            articulo.innerHTML = `
            <img src="${hab.imagen}" alt="Habitación ${hab.numero_habitacion}" class="img-habitacion">
            <div class="room-info">
            <h3>Habitación ${hab.tipo_habitacion} (N° ${hab.numero_habitacion})</h3>
            <p>Estado: <strong>${hab.estado}</strong></p>
            <span class="room-price">
            $${Number(hab.precio_noche).toLocaleString('es-CO')} / Noche
            </span>
            <button
            class="btn-reserve"
            onclick="reservar('${hab.tipo_habitacion}', ${hab.id_habitacion}, ${hab.precio_noche})">
            Reservar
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

// Cargar servicios adicionales desde la base de datos
async function cargarServicios() {

    const contenedor = document.getElementById('listaServicios');
    if (!contenedor) return;

    try {
        const respuesta = await fetch('/api/servicios');
        const servicios = await respuesta.json();
        contenedor.innerHTML = '';
        if (servicios.length === 0) {
            contenedor.innerHTML =
                '<p>No hay servicios disponibles.</p>';
            return;
        }

        servicios.forEach(servicio => {
            const label = document.createElement('label');
            label.innerHTML = `
                <input
                    type="checkbox"
                    class="servicio-checkbox"
                    data-id="${servicio.id_servicio}"
                    data-precio="${servicio.precio}"
                >
                ${servicio.nombre_servicio}
                ($${Number(servicio.precio)
                    .toLocaleString('es-CO')})
            `;
            contenedor.appendChild(label);
            label.querySelector('.servicio-checkbox').addEventListener('change',calcularTotalReserva);
            contenedor.appendChild(document.createElement('br'));
            contenedor.appendChild(document.createElement('br'));
        });
    } catch (error) {
        console.error('Error al cargar servicios:', error);
        contenedor.innerHTML = '<p class="error-msg">No se pudieron cargar los servicios.</p>';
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

function reservar(tipo, id, precio) {
    document.getElementById('idHabitacion').value = id;
    precioHabitacionSeleccionada = Number(precio);
    mostrarSeccion('reserva');
    alert(`Has seleccionado la habitación ${tipo}.`);
    calcularTotalReserva();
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
        // 1. Crear la reserva
        const respuesta = await fetch('/api/reservas/crear', {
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
        if (!respuesta.ok) {
            alert(resultado.mensaje);
            return;
        }

        //Obtener el ID de la reserva creada
        const id_reserva =
            resultado.id_reserva;

        //Buscar servicios seleccionados
        const serviciosSeleccionados = document.querySelectorAll('.servicio-checkbox:checked');


        //Guardar cada servicio en la reserva
        for (const checkbox of serviciosSeleccionados) {
            await fetch('/api/servicios/reserva', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    id_reserva: id_reserva,
                    id_servicio:
                        checkbox.dataset.id,
                    cantidad: 1
                })
            });
        }

        // Guardar ID para el pago
        document.getElementById(
            'idReservaPago'
        ).value = id_reserva;
        alert('Reserva y servicios registrados correctamente');

        //limpiar formulario para siguente reserva
        document.getElementById('fechaIngreso').value = '';
        document.getElementById('fechaSalida').value = '';
        document.getElementById('idHabitacion').value = '';
        document.querySelectorAll('.servicio-checkbox').forEach(c => {
            c.checked = false;
        });

precioHabitacionSeleccionada = 0;

        // Ir a pagos
        mostrarSeccion('pagos');
    } catch (error) {
        console.error('Error al crear reserva:', error);
        alert('Error al crear la reserva.');
    }
}

function calcularTotalReserva() {
    const fechaIngreso = document.getElementById('fechaIngreso').value;
    const fechaSalida = document.getElementById('fechaSalida').value;

    if (!fechaIngreso || !fechaSalida) {
        return;
    }

    const fechaInicio = new Date(fechaIngreso);
    const fechaFin = new Date(fechaSalida);
    const diferencia = fechaFin - fechaInicio;
    const noches = diferencia / (1000 * 60 * 60 * 24);

    if (noches <= 0) {
        return;
    }

    const valorHabitacion = precioHabitacionSeleccionada * noches;
    const serviciosSeleccionados = document.querySelectorAll('.servicio-checkbox:checked');
    let valorServicios = 0;

    serviciosSeleccionados.forEach(servicio => {
        valorServicios +=
            Number(servicio.dataset.precio);
    });

    const total = valorHabitacion + valorServicios;

    document.getElementById('valorReserva').value = total;
    document.getElementById('montoPago').value = total;

    console.log({
        noches,
        valorHabitacion,
        valorServicios,
        total
    });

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
    cargarServicios();
});