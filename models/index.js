'use strict';

const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const process = require('process');
const basename = path.basename(__filename);
const env = process.env.NODE_ENV || 'development';
const fileConfig = require(__dirname + '/../config/config.json')[env];

// Preferir variables de entorno (.env) si están definidas para no depender de config.json con password null
const config = {
  username: process.env.DB_USER || fileConfig.username,
  password: process.env.DB_PASSWORD === '' ? null : (process.env.DB_PASSWORD || fileConfig.password),
  database: process.env.DB_NAME || fileConfig.database,
  host: process.env.DB_HOST || fileConfig.host,
  dialect: fileConfig.dialect || 'mysql',
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : fileConfig.port
};
const db = {};

let sequelize;
if (config.use_env_variable) {
  sequelize = new Sequelize(process.env[config.use_env_variable], config);
} else {
  sequelize = new Sequelize(config.database, config.username, config.password, config);
}

fs
  .readdirSync(__dirname)
  .filter(file => {
    return (
      file.indexOf('.') !== 0 &&
      file !== basename &&
      file.slice(-3) === '.js' &&
      file.indexOf('.test.js') === -1
    );
  })
  .forEach(file => {
    const model = require(path.join(__dirname, file))(sequelize, Sequelize.DataTypes);
    db[model.name] = model;
  });

Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
