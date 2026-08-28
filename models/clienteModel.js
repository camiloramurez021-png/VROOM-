/**
 * @file clienteModel.js
 * @description Modelo encargado de las operaciones CRUD sobre la tabla cliente.
 * @author Anderson Ramirez
 */

const db = require('../config/db');

class ClienteModel {

    // Busca un cliente mediante su correo electrónico.
    static async buscarPorCorreo(correo) {

        const [rows] = await db.query(
            'SELECT * FROM cliente WHERE correo = ?',
            [correo]
        );

        return rows[0];
    }

    // Registra un nuevo cliente en la base de datos.
    static async registrar(
        nombre,
        correo,
        telefono,
        cedula,
        contrasena
    ) {

        const sql = `
            INSERT INTO cliente
            (nombre, correo, telefono, cedula, contrasena, rol)
            VALUES (?, ?, ?, ?, ?, 'cliente')
        `;

        const [result] = await db.query(
            sql,
            [
                nombre,
                correo,
                telefono,
                cedula,
                contrasena
            ]
        );

        return result;
    }

    // Obtiene todos los clientes registrados.
    static async obtenerTodos() {

        const [rows] = await db.query(
            'SELECT * FROM cliente'
        );

        return rows;
    }
}

module.exports = ClienteModel;