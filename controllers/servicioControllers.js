/**
 * @file servicioControllers.js
 * @description Controlador del módulo servicios adicionales.
 * @author Anderson Ramirez
 */

const Servicio =
require('../models/servicioModel');

const obtenerServicios =
async (req,res)=>{

    try{
        const servicios = await Servicio.obtenerServicios();
        res.json(servicios);
    }catch(error){
        res.status(500).json({
            mensaje:error.message
        });
    }
};

const registrarServicio =
async (req,res)=>{
    const {
        nombre_servicio,
        descripcion,
        precio
    } = req.body;

    try{
        await Servicio.registrarServicio(
            nombre_servicio,
            descripcion,
            precio
        );
        res.status(201).json({
            mensaje:'Servicio registrado correctamente'
        });
    }catch(error){
        res.status(500).json({
            mensaje:error.message
        });
    }
};
// Agregar servicio a una reserva
const agregarServicioReserva =
    async (req, res) => {
        const {
            id_reserva,
            id_servicio,
            cantidad
        } = req.body;

        try {
            if (
                !id_reserva ||
                !id_servicio ||
                !cantidad
            ) {
                return res.status(400).json({
                    mensaje: 'Todos los campos son obligatorios'
                });
            }
            await Servicio.agregarServicioReserva( id_reserva, id_servicio, cantidad);
            res.status(201).json({
                mensaje: 'Servicio agregado a la reserva correctamente'
            });

        } catch (error) {

            res.status(500).json({
                mensaje: error.message
            });

        }
    };


module.exports = {
    obtenerServicios,
    registrarServicio,
    agregarServicioReserva
};