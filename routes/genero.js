const express = require("express");
const router = express.Router();
const Genero = require("../models/genero");

//Obtener todos los generos
router.get("/",async(req,res)=>{
    try {
        const generos = await Genero.findAll();
        res.json(generos);
    } catch (error) {
        console.log("ERROR: "+error);
        res.status(500).json({"mensaje":"Error al obtener a los generos"})        
    }
});
//Obtener el autor por el ID
router.get("/:id",async(req,res)=>{
    try {
        const {id} = req.params;
        const genero = await Genero.findByPk(id);
        if (!genero) {
            return res.status(404).json({"mensaje":"No se encontró el genero"});
            
        }
        res.json(genero);
    } catch (error) {
        console.log("ERROR: "+error);
        res.status(500).json({"mensaje":"Error al obtener a los generos"})        
    }
});

//Creación del autor 
router.post("/",async(req,res)=>{
    try {
        const {nombre,descripcion} = req.body;
        const genero = await Genero.create({nombre,descripcion});
        res.status(201).json(genero);
    } catch (error) {
        console.log("ERROR: "+error);
        res.status(500).json({"mensaje":"No se creo el genero"});        
    }
});

//Actualización de los datos del autor
router.put("/:id",async(req,res)=>{
    try {
        const {id} = req.params;
        const genero = await Genero.findByPk(id);
        const {nombre,descripcion} = req.body;
        genero.update({nombre,descripcion});
        await res.status(200).json(genero);
    } catch (error) {
        console.log("ERROR: "+error);
        res.status(500).json({"mensaje":"No se actualizó"});        
    }
});
//Eliminación del autor
router.delete("/:id",async(req,res)=>{
    try {
        const {id} = req.params;
        const genero = await Genero.findByPk(id);
        await genero.destroy();
        res.status(200).json({"mensaje":"Eliminado correctamente"});
    } catch (error) {
        console.log("ERROR: "+error);
        res.status(500).json({"mensaje":"No se actualizó"});        
    }
});

module.exports=router;
