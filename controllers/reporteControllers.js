/**
 * @file reporteController.js
 * @description Controlador para reportes del sistema
 * @author Anderson Ramirez
 */

const ReporteModel =
require('../models/reporteModel');

const reporteClientes =
async (req,res)=>{
    try{
        const datos = await ReporteModel.obtenerClientes();
        res.json(datos);
    }catch(error){
        res.status(500).json({
            mensaje:error.message
        });
    }
};

const reporteHabitaciones =
async (req,res)=>{
    try{
        const datos = await ReporteModel.obtenerHabitaciones();
        res.json(datos);
    }catch(error){
        res.status(500).json({
            mensaje:error.message
        });
    }
};

const reportePagos =
async (req,res)=>{
    try{
        const datos = await ReporteModel.obtenerPagos();
        res.json(datos);
    }catch(error){
        res.status(500).json({
            mensaje:error.message
        });
    }
};

const reporteReservas =
async (req,res)=>{
    try{
        const datos = await ReporteModel.obtenerReservas();
        res.json(datos);
    }catch(error){
        res.status(500).json({
            mensaje:error.message
        });
    }
};

module.exports = {
    reporteClientes,
    reporteHabitaciones,
    reportePagos,
    reporteReservas
};