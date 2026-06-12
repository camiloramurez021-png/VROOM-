/**
 * @file servicioRoutes.js
 * @description Rutas del módulo servicios adicionales.
 * @author Anderson Ramirez
 */

const express = require('express');
const router = express.Router();

const {
    obtenerServicios,
    registrarServicio
} = require('../controllers/servicioControllers');

router.get('/', obtenerServicios);

router.post('/registrar', registrarServicio);

module.exports = router;