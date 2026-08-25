/**
 * @file reservaModel.js
 * @description Modelo encargado de gestionar las reservas.
 * @author Anderson Ramirez
 */

const db = require('../config/db');

class ReservaModel {

    //Registrar una nueva reserva.
    static async crearReserva(
        id_cliente,
        id_habitacion,
        fecha_ingreso,
        fecha_salida,
        estado
    ) {

        const sql = `
        INSERT INTO reserva
        (
            id_cliente,
            id_habitacion,
            fecha_ingreso,
            fecha_salida,
            estado
        )
        VALUES (?, ?, ?, ?, ?)
        `;

        const [result] = await db.query(
            sql,
            [
                id_cliente,
                id_habitacion,
                fecha_ingreso,
                fecha_salida,
                estado
            ]
        );
        return result;
    }

    // Verificar si una habitación está disponible en un rango de fechas
static async verificarDisponibilidad(
    id_habitacion,
    fecha_ingreso,
    fecha_salida
) {

    const sql = `
        SELECT id_reserva
        FROM reserva
        WHERE id_habitacion = ?
        AND fecha_ingreso < ?
        AND fecha_salida > ?
    `;

    const [rows] = await db.query(
        sql,
        [
            id_habitacion,
            fecha_salida,
            fecha_ingreso
        ]
    );

    return rows.length === 0;
}

    //Obtener todas las reservas.
    static async obtenerTodas() {

        const [rows] = await db.query(`
            SELECT *
            FROM reserva
        `);

        return rows;
    }
}

module.exports = ReservaModel;