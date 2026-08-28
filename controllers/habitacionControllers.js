/**
 * @file habitacionControllers.js
 * @description Controlador encargado de la lógica de habitaciones.
 * @author Anderson Ramirez
 */

const Habitacion = require('../models/habitacionModel');

// Obtener habitaciones
const obtenerHabitaciones = async (req, res) => {

    try {
        const habitaciones = await Habitacion.obtenerTodas();
        res.json(habitaciones);

    } catch (error) {
        res.status(500).json({
            mensaje: error.message
        });
    }
};

// Registrar habitación
const registrarHabitacion = async (req, res) => {
    const {
        numero_habitacion,
        tipo_habitacion,
        precio_noche,
        estado,
        imagen
    } = req.body;
    try {

        // Validar campos obligatorios
        if (
            !numero_habitacion ||
            !tipo_habitacion ||
            !precio_noche ||
            !estado
        ) {
            return res.status(400).json({
                mensaje: 'Todos los campos obligatorios deben estar completos'
            });
        }

        // Validar precio
        if (Number(precio_noche) <= 0) {
            return res.status(400).json({
                mensaje: 'El precio debe ser mayor que cero'
            });
        }

        // Verificar que el número sea válido
        if (Number(numero_habitacion) <= 0) {
            return res.status(400).json({
                mensaje: 'El número de habitación no es válido'
            });
        }

        // Registrar habitación
        const resultado =
            await Habitacion.registrar(
                numero_habitacion,
                tipo_habitacion,
                precio_noche,
                estado,
                imagen || null
            );
        res.status(201).json({
            mensaje: 'Habitación registrada correctamente',
            id_habitacion: resultado.insertId
        });

    } catch (error) {
        res.status(500).json({
            mensaje: error.message
        });
    }
};
module.exports = {
    obtenerHabitaciones,
    registrarHabitacion
};