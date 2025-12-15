const {sequelize,DataTypes} = require('./database');
const Autor = require("./autor");
const Genero= require("./genero");
const Libro =sequelize.define('Libro',{
    id: {
        type:DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    titulo:{
        type:DataTypes.TEXT,
        allowNull: false
    },
    editorial:{
        type:DataTypes.TEXT,
        allowNull: true
    },
    autor_id:{
        type:DataTypes.INTEGER,
        allowNull: false,
    } ,
    genero_id:{
        type:DataTypes.INTEGER,
        allowNull: false,
    } 
},{
        tableName:'libro',
        timestamps: false
    
});
Libro.belongsTo(Autor,{
    foreignKey:'autor_id',
    as:'autor'
})
Libro.belongsTo(Genero,{
    foreignKey:'genero_id',
    as:'genero'
})
module.exports=Libro;



