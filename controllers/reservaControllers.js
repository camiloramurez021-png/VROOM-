/**
 * @file reservaControllers.js
 * @description Controlador del módulo reservas.
 * @author Anderson Ramirez
 */

const Reserva = require('../models/reservaModel');


const crearReserva = async (req, res) => {

    const {
        id_cliente,
        id_habitacion,
        fecha_ingreso,
        fecha_salida
    } = req.body;


    try {
        // Validar campos obligatorios
        if (
            !id_cliente ||
            !id_habitacion ||
            !fecha_ingreso ||
            !fecha_salida
        ) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            });
        }

        // Validar fechas
        if (
            new Date(fecha_salida)
            <=
            new Date(fecha_ingreso)
        ) {
            return res.status(400).json({
                mensaje:
                    'La fecha de salida debe ser posterior a la fecha de ingreso'
            });
        }


        // Verificar disponibilidad
        const disponible =
            await Reserva.verificarDisponibilidad(
                id_habitacion,
                fecha_ingreso,
                fecha_salida
            );

        if (!disponible) {
            return res.status(400).json({
                mensaje:
                    'La habitación no está disponible para esas fechas'
            });
        }

        // Crear reserva
        const reserva =
            await Reserva.crearReserva(
                id_cliente,
                id_habitacion,
                fecha_ingreso,
                fecha_salida,
                'Activa'
            );

        res.status(201).json({
            mensaje:
                'Reserva registrada correctamente',
            id_reserva:
                reserva.insertId
        });

    } catch (error) {
        console.error(
            'Error al crear reserva:',
            error
        );

        res.status(500).json({
            mensaje: error.message
        });
    }
};

const obtenerReservas = async (req, res) => {
    try {
        const reservas =
            await Reserva.obtenerTodas();
        res.json(reservas);
    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });
    }
};

module.exports = {
    crearReserva,
    obtenerReservas
};