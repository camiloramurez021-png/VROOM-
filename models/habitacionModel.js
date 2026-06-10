/**
 * @file habitacionModel.js
 * @description Modelo encargado de consultar habitaciones.
 * @author Anderson Ramirez
 */
const db = require('../config/db');

class HabitacionModel {

    //Obtiene todas las habitaciones registradas.
    static async obtenerTodas() {

        const [rows] = await db.query(
            'SELECT * FROM habitacion'
        );

        return rows;
    }

}

module.exports = HabitacionModel;