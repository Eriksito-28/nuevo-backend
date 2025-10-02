const { Curso } = require('../models');

module.exports = {
  async getAll(req, res) {
    const cursos = await Curso.findAll();
    res.json(cursos);
  },
  async getById(req, res) {
    const curso = await Curso.findByPk(req.params.id);
    if (!curso) return res.status(404).send("No encontrado");
    res.json(curso);
  },
  async create(req, res) {
    const nuevo = await Curso.create(req.body);
    res.status(201).json(nuevo);
  },
  async update(req, res) {
    const curso = await Curso.findByPk(req.params.id);
    if (!curso) return res.status(404).send("No encontrado");
    await curso.update(req.body);
    res.json(curso);
  },
  async delete(req, res) {
    const curso = await Curso.findByPk(req.params.id);
    if (!curso) return res.status(404).send("No encontrado");
    await curso.destroy();
    res.send("Eliminado");
  }
};