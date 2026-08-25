/**
 * @file servicioRoutes.js
 * @description Rutas del módulo servicios adicionales.
 * @author Anderson Ramirez
 */

const express = require('express');
const router = express.Router();

const {
    obtenerServicios,
    registrarServicio,
    agregarServicioReserva
} = require('../controllers/servicioControllers');

// Obtener todos los servicios
router.get('/', obtenerServicios);

// Registrar un nuevo servicio
router.post('/registrar', registrarServicio);

// Agregar un servicio a una reserva
router.post('/reserva', agregarServicioReserva);

module.exports = router;