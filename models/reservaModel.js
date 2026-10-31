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
        AND estado <> 'Cancelada'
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
    // Obtener todas las reservas con el número de habitación (administrador).
    static async obtenerTodasConHabitacion() {

        const [rows] = await db.query(`
            SELECT
                r.id_reserva,
                r.id_cliente,
                c.nombre,
                r.id_habitacion,
                h.numero_habitacion,
                DATE_FORMAT(r.fecha_ingreso, '%Y-%m-%d') AS fecha_ingreso,
                DATE_FORMAT(r.fecha_salida, '%Y-%m-%d') AS fecha_salida,
                r.estado
            FROM reserva r
            INNER JOIN cliente c
                ON r.id_cliente = c.id_cliente
            INNER JOIN habitacion h
                ON r.id_habitacion = h.id_habitacion
            ORDER BY r.id_reserva DESC
        `);

        return rows;
    }

    // Obtener las reservas de un cliente.
    static async obtenerPorCliente(id_cliente) {

        const [rows] = await db.query(`
            SELECT
                r.id_reserva,
                r.id_cliente,
                r.id_habitacion,
                h.numero_habitacion,
                DATE_FORMAT(r.fecha_ingreso, '%Y-%m-%d') AS fecha_ingreso,
                DATE_FORMAT(r.fecha_salida, '%Y-%m-%d') AS fecha_salida,
                r.estado
            FROM reserva r
            INNER JOIN habitacion h
                ON r.id_habitacion = h.id_habitacion
            WHERE r.id_cliente = ?
            ORDER BY r.id_reserva DESC
        `, [id_cliente]);

        return rows;
    }

    // Obtener una reserva por su ID (incluye si la estadía ya inició).
    static async obtenerPorId(id_reserva) {

        const [rows] = await db.query(`
            SELECT
                id_reserva,
                id_cliente,
                id_habitacion,
                estado,
                (fecha_ingreso <= CURDATE()) AS ya_inicio
            FROM reserva
            WHERE id_reserva = ?
        `, [id_reserva]);

        return rows[0];
    }

    // Cancelar una reserva (cambia el estado, no borra el registro).
    static async cancelar(id_reserva) {

        const [result] = await db.query(
            "UPDATE reserva SET estado = 'Cancelada' WHERE id_reserva = ?",
            [id_reserva]
        );

        return result;
    }
}

module.exports = ReservaModel;