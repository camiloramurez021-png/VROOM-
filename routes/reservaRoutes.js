/**
 * @file reservaRoutes.js
 * @description Rutas del módulo reservas.
 * @author Anderson Ramirez
 */

const express = require('express');
const router = express.Router();

const {
    crearReserva,
    obtenerReservas,
    obtenerReservasDetalle,
    obtenerReservasCliente,
    cancelarReserva
} = require('../controllers/reservaControllers');

router.post('/crear', crearReserva);

router.get('/', obtenerReservas);

// Todas las reservas con habitación y cliente (administrador)
router.get('/todas', obtenerReservasDetalle);

// Reservas de un cliente
router.get('/cliente/:id_cliente', obtenerReservasCliente);

// Cancelar una reserva
router.put('/:id/cancelar', cancelarReserva);

module.exports = router;