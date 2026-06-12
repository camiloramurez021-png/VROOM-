/**
 * @file pagoControllers.js
 * @description Controlador del módulo pagos.
 * @author Anderson Ramirez
 */

const Pago =
require('../models/pagoModel');

const registrarPago =
async (req, res) => {
    const {
        id_reserva,
        fecha_pago,
        monto,
        metodo_pago
    } = req.body;

    try {
        await Pago.registrarPago(
            id_reserva,
            fecha_pago,
            monto,
            metodo_pago
        );
        res.status(201).json({
            mensaje: 'Pago registrado correctamente'
        });
    } catch (error) {
        res.status(500).json({
            mensaje: error.message
        });
    }
};

const obtenerPagos =
async (req, res) => {

    try {
        const pagos =
            await Pago.obtenerPagos();

        res.json(pagos);
    } catch (error) {
        res.status(500).json({
            mensaje: error.message
        });
    }
};

module.exports = {
    registrarPago,
    obtenerPagos
};