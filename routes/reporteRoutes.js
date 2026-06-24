/**
 * @file reporteRoutes.js
 * @description Consultas para reportes del sistema.
 * @author Anderson Ramirez
 */
const express = require('express');

const router = express.Router();

const { reporteReservas, reportePagos, reporteClientes, reporteHabitaciones} = require('../controllers/reporteControllers');
router.get('/reservas', reporteReservas);
router.get('/pagos', reportePagos);
router.get('/clientes', reporteClientes);
router.get('/habitaciones', reporteHabitaciones);

module.exports = router;