/**
 * @file servicioModel.js
 * @description Modelo para servicios adicionales.
 * @author Anderson Ramirez
 */

const db = require('../config/db');

class ServicioModel {
    static async obtenerServicios() {
        const [rows] = await db.query('SELECT * FROM servicios_adicionales');
        return rows;
    }
    static async registrarServicio(nombre_servicio, descripcion, precio) {
        const sql = `INSERT INTO servicios_adicionales(nombre_servicio, descripcion, precio) VALUES (?, ?, ?)`;
        const [result] = await db.query(sql, [nombre_servicio, descripcion, precio]);
        return result;
    }
    // Registrar un servicio en una reserva
    static async agregarServicioReserva(id_reserva, id_servicio, cantidad) {
        const sql = `INSERT INTO reserva_servicio(id_reserva, id_servicio, cantidad) VALUES (?, ?, ?)`;
        const [result] = await db.query(sql,[id_reserva, id_servicio, cantidad]);
        return result;
    }
}

module.exports = ServicioModel;