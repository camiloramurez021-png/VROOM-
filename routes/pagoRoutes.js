/**
 * @file pagoRoutes.js
 * @description Rutas del módulo pagos.
 * @author Anderson Ramirez
 */

const express = require('express');
const router = express.Router();

const {
    registrarPago,
    obtenerPagos
} = require('../controllers/pagoControllers');

router.post('/registrar', registrarPago);

router.get('/', obtenerPagos);

module.exports = router;