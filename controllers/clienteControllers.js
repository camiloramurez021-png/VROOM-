/**
 * @file clienteControllers.js
 * @description Controlador encargado de la lógica de negocio de clientes.
 * @author Anderson Ramirez
 */

const Cliente = require('../models/clienteModel');


// Registrar un nuevo cliente.
const registrarCliente = async (req, res) => {

    const {
        nombre,
        correo,
        telefono,
        cedula,
        contrasena
    } = req.body;

    try {

        // Validar campos obligatorios
        if (!nombre || !correo || !cedula || !contrasena) {

            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            });

        }

        // Verificar si el correo ya existe
        const existe = await Cliente.buscarPorCorreo(correo);

        if (existe) {

            return res.status(400).json({
                mensaje: 'El correo ya está registrado'
            });

        }

        // Registrar como CLIENTE
        await Cliente.registrar(
            nombre,
            correo,
            telefono,
            cedula,
            contrasena
        );

        res.status(201).json({
            mensaje: 'Cliente registrado correctamente'
        });

    } catch (error) {

        console.error('Error al registrar cliente:', error);

        res.status(500).json({
            mensaje: error.message
        });
    }
};


// Iniciar sesión.
const loginCliente = async (req, res) => {

    const {
        correo,
        contrasena
    } = req.body;

    try {

        // Validar datos
        if (!correo || !contrasena) {

            return res.status(400).json({
                mensaje: 'Correo y contraseña son obligatorios'
            });

        }

        // Buscar usuario por correo
        const usuario =
            await Cliente.buscarPorCorreo(correo);

        if (!usuario) {

            return res.status(401).json({
                mensaje: 'Correo no registrado'
            });

        }

        // Comparar contraseña
        if (usuario.contrasena !== contrasena) {

            return res.status(401).json({
                mensaje: 'Contraseña incorrecta'
            });

        }

        // Devolver usuario y rol
        res.status(200).json({

            mensaje: 'Autenticación exitosa',

            usuario: {
                id_cliente: usuario.id_cliente,
                nombre: usuario.nombre,
                correo: usuario.correo,
                telefono: usuario.telefono,
                cedula: usuario.cedula,
                rol: usuario.rol
            }

        });

    } catch (error) {

        console.error('Error en login:', error);

        res.status(500).json({
            mensaje: error.message
        });
    }
};


// Obtener todos los clientes.
const obtenerClientes = async (req, res) => {

    try {

        const clientes =
            await Cliente.obtenerTodos();

        res.json(clientes);

    } catch (error) {

        console.error('Error al obtener clientes:', error);

        res.status(500).json({
            mensaje: error.message
        });
    }
};


module.exports = {
    registrarCliente,
    loginCliente,
    obtenerClientes
};