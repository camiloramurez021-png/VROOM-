/**
 * @file habitacionRoutes.js
 * @description Rutas para la gestión de habitaciones.
 * @author Anderson Ramirez
 */

const express = require('express');

const router = express.Router();

const {
    obtenerHabitaciones,
    registrarHabitacion
} = require('../controllers/habitacionControllers');

// Obtener todas las habitaciones
router.get('/', obtenerHabitaciones);

// Registrar una nueva habitación
router.post('/registrar', registrarHabitacion);

module.exports = router;