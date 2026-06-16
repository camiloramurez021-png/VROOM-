/**
 * @file reservaControllers.js
 * @description Controlador del módulo reservas.
 * @author Anderson Ramirez
 */

const Reserva = require('../models/reservaModel');

const crearReserva = async (req, res) => {

    const {
        id_cliente,
        id_habitacion,
        fecha_ingreso,
        fecha_salida
    } = req.body;

    try {
        const reserva = await Reserva.crearReserva(
        id_cliente,
        id_habitacion,
        fecha_ingreso,
        fecha_salida,
        'Activa'
    );

res.status(201).json({
    mensaje: 'Reserva registrada correctamente',
    id_reserva: reserva.insertId
});
    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });
    }
};

const obtenerReservas = async (req, res) => {

    try {
        const reservas =
            await Reserva.obtenerTodas();

        res.json(reservas);
    } catch (error) {
        res.status(500).json({
            mensaje: error.message
        });
    }
};

module.exports = {
    crearReserva,
    obtenerReservas
};