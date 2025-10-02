'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Estudiante extends Model {
    static associate(models) {
      Estudiante.belongsTo(models.Curso, {
        foreignKey: 'cursoId',
        as: 'curso'
      });
    }
  }

  Estudiante.init({
    nombre: DataTypes.STRING,
    apellido: DataTypes.STRING,
    edad: DataTypes.INTEGER,
    grado: DataTypes.STRING,
    seccion: DataTypes.STRING,
    direccion: DataTypes.STRING,
    email: DataTypes.STRING,
    cursoId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Estudiante',
    tableName: 'estudiantes'
  });

  return Estudiante;
};