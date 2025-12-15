const express = require("express");
const router = express.Router();
const Libro = require("../models/libro");
const Autor = require("../models/autor");
const Genero = require("../models/genero");

//Obtener todos los libros
router.get("/",async(req,res)=>{
    try {
        const libros = await Libro.findAll({
            include:[{
                model: Autor,
                as: 'autor',
                attributes: ['id','nombre','nacionalidad']
            },
            {
                model: Genero,
                as: 'genero',
                attributes: ['id','nombre','descripcion']
            }]
        });
        res.json(libros);
    } catch (error) {
        console.log("ERROR: "+error);
        res.status(500).json({"mensaje ":"Error al obtener a los libros"})        
    }
});
//Obtener el libro por el ID
router.get("/:id",async(req,res)=>{
    try {
        const {id} = req.params;
        const libro = await Libro.findOne({
            where: { id },
            include:[{
                model: Autor,
                as: 'autor',
                attributes: ['id','nombre','nacionalidad']
            },
            {
                model: Genero,
                as: 'genero',
                attributes: ['id','nombre','descripcion']
            }]
        });
        res.json(libro);
    } catch (error) {
        console.log("ERROR: "+error);
        res.status(500).json({"mensaje ":"Error al obtener a los libros"})        
    }
});
// Mostrar el libro por autor y genero
router.get("/autor/:autor_id",async(req,res)=>{
    try {
        const {autor_id}=req.params;
        const libros = await Libro.findAll({
            where: { autor_id },
        });
        if (libros.length==0){
            return res.status(400).json({"mensaje ":"Error o no existe los libros del autor"})   
        }
        res.json(libros);

    } catch (error) {
        console.log("ERROR: "+error);
        res.status(500).json({"mensaje ":"Error al obtener el autor y sus libros"})   
    }
});
router.get("/genero/:genero_id",async(req,res)=>{
    try {
        const {genero_id}=req.params;
        const libros = await Libro.findAll({
            where: { genero_id },
        });
        if (libros.length==0){
            return res.status(400).json({"mensaje ":"Error o no existe los libros del genero"})   
        }
        res.json(libros);

    } catch (error) {
        console.log("ERROR: "+error);
        res.status(500).json({"mensaje ":"Error al obtener el genero y sus libros"})   
    }
});
//Creación del libro 
router.post("/",async(req,res)=>{
    try {
        const {titulo,editorial,autor_id,genero_id} = req.body;
        const autor = await Autor.findByPk(autor_id);
        if (!autor) {
            return  res.status(404).json({"mensaje":"El autor no existe"});
        }
        const genero = await Genero.findByPk(genero_id);
        if (!genero) {
            return  res.status(404).json({"mensaje":"El género no existe"});
        }
        const libro = await Libro.create({titulo,editorial,autor_id,genero_id});
        res.status(201).json(libro);
    } catch (error) {
        console.log("ERROR: "+error);
        res.status(500).json({"mensaje":"No se creo el libro"});        
    }
});

//Actualización de los datos del libro
router.put("/:id",async(req,res)=>{
    try {
        const {id} = req.params;
        const libro = await Libro.findByPk(id);
        if (!libro) {
            return res.status(404).json({"mensaje":"El libro no existe"});
        }
        const {titulo,editorial,autor_id,genero_id} = req.body;
        const autor = await Autor.findByPk(autor_id);
        if (!autor) {
            return  res.status(404).json({"mensaje":"El autor no existe"});
        }
        const genero = await Genero.findByPk(genero_id);
        if (!genero) {
            return  res.status(404).json({"mensaje":"El género no existe"});
        }
        await libro.update({titulo,editorial,autor_id,genero_id});
        res.status(200).json(libro);
    } catch (error) {
        console.log("ERROR: "+error);
        res.status(500).json({"mensaje":"No se actualizó"});        
    }
});
//Eliminación del libro
router.delete("/:id",async(req,res)=>{
    try {
        const {id} = req.params;
        const libro = await Libro.findByPk(id);
        if (!libro) {
            return res.status(404).json({"mensaje":"El libro no existe"});
        }
        await libro.destroy();
        res.status(200).json({"mensaje":"Eliminado correctamente"});
    } catch (error) {
        console.log("ERROR: "+error);
        res.status(500).json({"mensaje":"No se eliminó"});        
    }
});


module.exports=router;
