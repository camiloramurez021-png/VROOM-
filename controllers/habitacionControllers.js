/**
 * @file habitacionControllers.js
 * @description Controlador encargado de la gestión de habitaciones.
 * @author Anderson Ramirez
 */
const Habitacion =
require('../models/habitacionModel');

//Consultar todas las habitaciones.
const obtenerHabitaciones =
async (req,res)=>{

    try{

        const habitaciones =
            await Habitacion.obtenerTodas();

        res.json(habitaciones);

    }catch(error){

        res.status(500).json({
            mensaje:error.message
        });

    }

};

module.exports = {
    obtenerHabitaciones
};