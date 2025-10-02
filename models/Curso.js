'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Curso extends Model {
    static associate(models) {
      Curso.hasMany(models.Estudiante, {
        foreignKey: 'cursoId',
        as: 'estudiantes'
      });
    }
  }

  Curso.init({
    nombre: DataTypes.STRING,
    detalle: DataTypes.TEXT
  }, {
    sequelize,
    modelName: 'Curso',
    tableName: 'cursos'
  });

  return Curso;
};