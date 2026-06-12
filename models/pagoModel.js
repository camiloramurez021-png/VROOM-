/**
 * @file pagoModel.js
 * @description Modelo encargado de gestionar pagos.
 * @author Anderson Ramirez
 */

const db = require('../config/db');

class PagoModel {
    static async registrarPago(
        id_reserva,
        fecha_pago,
        monto,
        metodo_pago
    ) {
        const sql = ` INSERT INTO pago(id_reserva, fecha_pago, monto, metodo_pago)
        VALUES (?, ?, ?, ?)`;
        const [result] = await db.query(
            sql,
            [
                id_reserva,
                fecha_pago,
                monto,
                metodo_pago
            ]
        );
        return result;
    }

    static async obtenerPagos() {
        const [rows] =
            await db.query(
                'SELECT * FROM pago'
            );
        return rows;
    }
}

module.exports = PagoModel;