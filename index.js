const express = require("express");
const app = express();
const {sequelize}= require("./models/database");
const autor = require("./routes/autor")
const genero = require("./routes/genero")
const libro = require("./routes/libro") 
app.use(express.json());
const cors = require("cors");
app.use(cors());
const PORT = 3001;
app.use('/autor',autor);
app.use('/genero',genero);
app.use('/libro',libro);
 
const start = async()=>{
    try {
        await sequelize.authenticate();
        console.log("Conexión exitosa a la base de datos");
        app.listen(PORT,()=>{
            console.log(`Escuchando desde el puerto: http://localhost:${PORT}`);
        }
        );
    } catch (error) {
        console.log("Error al conectar a la base de datos: "+error);
    }          
};
start();