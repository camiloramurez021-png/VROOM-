/**
 * @file habitacionModel.js
 * @description Modelo encargado de las operaciones sobre la tabla habitacion.
 * @author Anderson Ramirez
 */

const db = require('../config/db');

class HabitacionModel {

    // Obtener todas las habitaciones
    static async obtenerTodas() {
        const [rows] = await db.query(
            'SELECT * FROM habitacion'
        );
        return rows;
    }

    // Registrar una nueva habitación
    static async registrar(
        numero_habitacion,
        tipo_habitacion,
        precio_noche,
        estado,
        imagen
    ) {
        const sql = `
            INSERT INTO habitacion
            (numero_habitacion, tipo_habitacion, precio_noche, estado, imagen)
            VALUES (?, ?, ?, ?, ?)
        `;
        const [result] = await db.query(
            sql,
            [
                numero_habitacion,
                tipo_habitacion,
                precio_noche,
                estado,
                imagen
            ]
        );
        return result;
    }
}

module.exports = HabitacionModel;