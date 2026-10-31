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

// Obtener todas las reservas con datos de cliente y habitación (administrador)
const obtenerReservasDetalle = async (req, res) => {
    try {
        const reservas =
            await Reserva.obtenerTodasConHabitacion();
        res.json(reservas);
    } catch (error) {
        res.status(500).json({
            mensaje: error.message
        });
    }
};

// Obtener las reservas de un cliente
const obtenerReservasCliente = async (req, res) => {
    try {
        const reservas =
            await Reserva.obtenerPorCliente(
                req.params.id_cliente
            );
        res.json(reservas);
    } catch (error) {
        res.status(500).json({
            mensaje: error.message
        });
    }
};

// Cancelar una reserva
const cancelarReserva = async (req, res) => {

    const { id } = req.params;
    const { id_cliente, rol } = req.body;

    try {
        const reserva =
            await Reserva.obtenerPorId(id);

        if (!reserva) {
            return res.status(404).json({
                mensaje: 'La reserva no existe'
            });
        }

        const esAdmin = rol === 'administrador';

        // Solo el dueño de la reserva o un administrador pueden cancelarla
        if (
            !esAdmin &&
            String(reserva.id_cliente) !== String(id_cliente)
        ) {
            return res.status(403).json({
                mensaje: 'No tiene permiso para cancelar esta reserva'
            });
        }

        if (reserva.estado === 'Cancelada') {
            return res.status(400).json({
                mensaje: 'La reserva ya fue cancelada'
            });
        }

        if (reserva.estado === 'Finalizada') {
            return res.status(400).json({
                mensaje: 'No se puede cancelar una reserva finalizada'
            });
        }

        // Un cliente no puede cancelar una vez iniciada la estadía
        if (!esAdmin && reserva.ya_inicio) {
            return res.status(400).json({
                mensaje: 'No se puede cancelar una reserva cuya estadía ya inició'
            });
        }

        await Reserva.cancelar(id);

        res.json({
            mensaje: 'Reserva cancelada correctamente'
        });

    } catch (error) {
        console.error('Error al cancelar reserva:', error);

        res.status(500).json({
            mensaje: error.message
        });
    }
};

module.exports = {
    crearReserva,
    obtenerReservas,
    obtenerReservasDetalle,
    obtenerReservasCliente,
    cancelarReserva
};