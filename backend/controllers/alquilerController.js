const { Alquiler, Bicicleta, Cliente } = require('../models');

exports.getAll = async (req, res) => {
  try {
    const alquileres = await Alquiler.findAll({
      include: [{ model: Cliente }, { model: Bicicleta }],
    });
    res.json(alquileres);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const alquiler = await Alquiler.findByPk(req.params.id, {
      include: [{ model: Cliente }, { model: Bicicleta }],
    });
    if (!alquiler) return res.status(404).json({ error: 'Alquiler no encontrado' });
    res.json(alquiler);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Crear un alquiler: valida que la bicicleta exista y esté disponible.
exports.create = async (req, res) => {
  try {
    const { cliente_id, bicicleta_id, fecha_inicio } = req.body;

    const cliente = await Cliente.findByPk(cliente_id);
    if (!cliente) return res.status(404).json({ error: 'Cliente no encontrado' });

    const bicicleta = await Bicicleta.findByPk(bicicleta_id);
    if (!bicicleta) return res.status(404).json({ error: 'Bicicleta no encontrada' });
    if (bicicleta.estado !== 'disponible') {
      return res.status(400).json({ error: 'La bicicleta no está disponible para alquiler' });
    }

    const alquiler = await Alquiler.create({
      cliente_id,
      bicicleta_id,
      fecha_inicio: fecha_inicio || new Date(),
      fecha_fin: null,
    });

    bicicleta.estado = 'alquilada';
    await bicicleta.save();

    res.status(201).json(alquiler);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Actualizar (por ejemplo, corregir fechas)
exports.update = async (req, res) => {
  try {
    const alquiler = await Alquiler.findByPk(req.params.id);
    if (!alquiler) return res.status(404).json({ error: 'Alquiler no encontrado' });
    await alquiler.update(req.body);
    res.json(alquiler);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Finalizar un alquiler: pone fecha_fin y libera la bicicleta.
exports.finalizar = async (req, res) => {
  try {
    const alquiler = await Alquiler.findByPk(req.params.id);
    if (!alquiler) return res.status(404).json({ error: 'Alquiler no encontrado' });
    if (alquiler.fecha_fin) {
      return res.status(400).json({ error: 'Este alquiler ya fue finalizado' });
    }

    alquiler.fecha_fin = new Date();
    await alquiler.save();

    const bicicleta = await Bicicleta.findByPk(alquiler.bicicleta_id);
    if (bicicleta) {
      bicicleta.estado = 'disponible';
      await bicicleta.save();
    }

    res.json(alquiler);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const alquiler = await Alquiler.findByPk(req.params.id);
    if (!alquiler) return res.status(404).json({ error: 'Alquiler no encontrado' });
    await alquiler.destroy();
    res.json({ mensaje: 'Alquiler eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
