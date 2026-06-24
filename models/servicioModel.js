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
}

module.exports = ServicioModel;