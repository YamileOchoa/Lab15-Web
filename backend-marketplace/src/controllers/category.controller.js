const Category = require('../models/Category');

const getAll = async (req, res) => {
  try {
    const categories = await Category.findAll();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener categorías', error: err.message });
  }
};

const create = async (req, res) => {
  try {
    const { nombre } = req.body;
    const category = await Category.create({ nombre });
    res.status(201).json(category);
  } catch (err) {
    res.status(500).json({ message: 'Error al crear categoría', error: err.message });
  }
};

module.exports = { getAll, create };
