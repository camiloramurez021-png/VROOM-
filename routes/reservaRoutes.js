/**
 * @file reservaRoutes.js
 * @description Rutas del módulo reservas.
 * @author Anderson Ramirez
 */

const express = require('express');
const router = express.Router();

const {
    crearReserva,
    obtenerReservas
} = require('../controllers/reservaControllers');

router.post('/crear', crearReserva);

router.get('/', obtenerReservas);

module.exports = router;