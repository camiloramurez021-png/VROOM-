/**
 * @file clienteRoutes.js
 * @description Rutas HTTP para la gestión de clientes.
 * @author Anderson Ramirez
 */
const express = require('express');

const router = express.Router();

const {
    registrarCliente,
    loginCliente,
    obtenerClientes
} = require('../controllers/clienteControllers');


// Registrar cliente
router.post('/registro', registrarCliente);
// Iniciar sesión
router.post('/login', loginCliente);
// Obtener listado de clientes
router.get('/', obtenerClientes);

module.exports = router;