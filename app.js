const express = require('express');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(require('./middlewares/cors'));

app.use('/api/estudiantes', require('./routes/estudiantes'));
app.use('/api/cursos', require('./routes/cursos'));

module.exports = app;