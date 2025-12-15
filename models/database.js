const {Sequelize,DataTypes} = require("sequelize");
const sequelize = new Sequelize('biblioteca_orm','postgres','espe',{
    host:'localhost',dialect:'postgres',port:5434
});

module.exports ={sequelize,DataTypes}