/**
 * @file app.js
 * @description Punto de entrada principal del sistema V-ROOM.
 * @author Anderson Ramirez
 */
const express = require('express');
const path = require('path');

const app = express();

// Permite recibir datos JSON
app.use(express.json());

// Permite recibir datos desde formularios HTML
app.use(express.urlencoded({
    extended:true
}));

// Configuración de archivos estáticos
app.use(
    express.static(
        path.join(__dirname,'public')
    )
);

// Rutas del módulo clientes
app.use('/api/clientes', require('./routes/clienteRoutes'));
// Rutas del módulo habitaciones
app.use('/api/habitaciones', require('./routes/habitacionRoutes'));
// Rutas del módulo reservas
app.use('/api/reservas', require('./routes/reservaRoutes'));
// Rutas del módulo pagos
app.use('/api/pagos', require('./routes/pagoRoutes'));
// Rutas del módulo servicios adicionales
app.use('/api/servicios', require('./routes/servicioRoutes'));
//Ruta del modulo reportes
const reporteRoutes = require('./routes/reporteRoutes');
app.use('/api/reportes', reporteRoutes);

// Puerto de ejecución del servidor
const PORT = 3000;

// Inicialización del servidor
app.listen(PORT, ()=>{

    console.log(
        `Servidor iniciado en puerto ${PORT}`
    );

});