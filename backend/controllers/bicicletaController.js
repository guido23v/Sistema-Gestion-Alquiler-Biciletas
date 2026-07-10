const { Bicicleta } = require('../models');

exports.getAll = async (req, res) => {
  try {
    const bicicletas = await Bicicleta.findAll();
    res.json(bicicletas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const bicicleta = await Bicicleta.findByPk(req.params.id);
    if (!bicicleta) return res.status(404).json({ error: 'Bicicleta no encontrada' });
    res.json(bicicleta);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const bicicleta = await Bicicleta.create(req.body);
    res.status(201).json(bicicleta);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const bicicleta = await Bicicleta.findByPk(req.params.id);
    if (!bicicleta) return res.status(404).json({ error: 'Bicicleta no encontrada' });
    await bicicleta.update(req.body);
    res.json(bicicleta);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const bicicleta = await Bicicleta.findByPk(req.params.id);
    if (!bicicleta) return res.status(404).json({ error: 'Bicicleta no encontrada' });
    await bicicleta.destroy();
    res.json({ mensaje: 'Bicicleta eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
