/**
 * @file reporteModel.js
 * @description Consultas para reportes del sistema.
 * @author Anderson Ramirez
 */

const db = require('../config/db');

class ReporteModel {

    static async obtenerReservas() {
        const [rows] = await db.query(`
            SELECT
                r.id_reserva,
                c.nombre,
                h.numero_habitacion,
                r.fecha_ingreso,
                r.fecha_salida,
                r.estado
            FROM reserva r
            INNER JOIN cliente c
                ON r.id_cliente = c.id_cliente
            INNER JOIN habitacion h
                ON r.id_habitacion = h.id_habitacion
        `);
        return rows;
    }

    static async obtenerPagos() {
        const [rows] = await db.query(`
            SELECT
                p.id_pago,
                c.nombre,
                p.fecha_pago,
                p.monto,
                p.metodo_pago
            FROM pago p
            INNER JOIN reserva r
                ON p.id_reserva = r.id_reserva
            INNER JOIN cliente c
                ON r.id_cliente = c.id_cliente
        `);
        return rows;
    }

    static async obtenerClientes() {
        const [rows] = await db.query(`
            SELECT
                nombre,
                correo,
                telefono,
                cedula
            FROM cliente
        `);
        return rows;
    }

    static async obtenerHabitaciones() { 
        const [rows] = await db.query(`
            SELECT 
            id_habitacion,
            numero_habitacion,
            tipo_habitacion,
            precio_noche,
            estado
            FROM habitacion
        `);
        return rows;
    }

    
}

module.exports = ReporteModel;