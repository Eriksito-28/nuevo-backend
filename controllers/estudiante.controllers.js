const { Estudiante, Curso } = require('../models');

module.exports = {
  async getAll(req, res) {
    const estudiantes = await Estudiante.findAll({
      include: {
        model: Curso,
        as: 'curso'
      }
    });
    res.json(estudiantes);
  },

  async getById(req, res) {
    const estudiante = await Estudiante.findByPk(req.params.id, {
      include: {
        model: Curso,
        as: 'curso'
      }
    });
    if (!estudiante) return res.status(404).send("No encontrado");
    res.json(estudiante);
  },

  async create(req, res) {
    const nuevo = await Estudiante.create(req.body);
    res.status(201).json(nuevo);
  },

  async update(req, res) {
    const estudiante = await Estudiante.findByPk(req.params.id);
    if (!estudiante) return res.status(404).send("No encontrado");
    await estudiante.update(req.body);
    res.json(estudiante);
  },

  async delete(req, res) {
    const estudiante = await Estudiante.findByPk(req.params.id);
    if (!estudiante) return res.status(404).send("No encontrado");
    await estudiante.destroy();
    res.send("Eliminado");
  }
};