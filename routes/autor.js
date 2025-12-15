const express = require("express");
const router = express.Router();
const Autor = require("../models/autor");

//Obtener todos los autores
router.get("/",async(req,res)=>{
    try {
        const autores = await Autor.findAll();
        res.json(autores);
    } catch (error) {
        console.log("ERROR: "+error);
        res.status(500).json({"mensaje":"Error al obtener a los autores"})        
    }
});
//Obtener el autor por el ID
router.get("/:id",async(req,res)=>{
    try {
        const {id} = req.params;
        const autor = await Autor.findByPk(id);
        if (!autor) {
            return res.status(404).json({"mensaje":"No se encontró el autor"});
            
        }
        res.json(autor);
    } catch (error) {
        console.log("ERROR: "+error);
        res.status(500).json({"mensaje":"Error al obtener a los autores"})        
    }
});

//Creación del autor 
router.post("/",async(req,res)=>{
    try {
        const {nombre,nacionalidad} = req.body;
        const autor = await Autor.create({nombre,nacionalidad});
        res.status(201).json(autor);
    } catch (error) {
        console.log("ERROR: "+error);
        res.status(500).json({"mensaje":"No se creo el autor"});        
    }
});

//Actualización de los datos del autor
router.put("/:id",async(req,res)=>{
    try {
        const {id} = req.params;
        const autor = await Autor.findByPk(id);
        const {nombre,nacionalidad} = req.body;
        autor.update({nombre,nacionalidad});
        await res.status(200).json(autor);
    } catch (error) {
        console.log("ERROR: "+error);
        res.status(500).json({"mensaje":"No se actualizó"});        
    }
});
//Eliminación del autor
router.delete("/:id",async(req,res)=>{
    try {
        const {id} = req.params;
        const autor = await Autor.findByPk(id);
        await autor.destroy();
        res.status(200).json({"mensaje":"Eliminado correctamente"});
    } catch (error) {
        console.log("ERROR: "+error);
        res.status(500).json({"mensaje":"No se actualizó"});        
    }
});

module.exports=router;
