const { Estacion } = require('../models');

exports.getAll = async (req, res) => {
  try {
    const estaciones = await Estacion.findAll();
    res.json(estaciones);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const estacion = await Estacion.findByPk(req.params.id);
    if (!estacion) return res.status(404).json({ error: 'Estación no encontrada' });
    res.json(estacion);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const estacion = await Estacion.create(req.body);
    res.status(201).json(estacion);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const estacion = await Estacion.findByPk(req.params.id);
    if (!estacion) return res.status(404).json({ error: 'Estación no encontrada' });
    await estacion.update(req.body);
    res.json(estacion);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const estacion = await Estacion.findByPk(req.params.id);
    if (!estacion) return res.status(404).json({ error: 'Estación no encontrada' });
    await estacion.destroy();
    res.json({ mensaje: 'Estación eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
