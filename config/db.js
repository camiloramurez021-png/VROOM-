/**
 * @file db.js
 * @description Configuración de la conexión a MySQL mediante pool de conexiones.
 * @author Anderson Ramirez
 */
const mysql = require('mysql2/promise');

// Creación del pool de conexiones
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'vroom_db',
    port: 3307,
    waitForConnections: true,
    connectionLimit: 10
});

// Exporta la conexión para ser utilizada por los modelos
module.exports = pool;