const Product = require('../models/Product');
const Category = require('../models/Category');

const getAll = async (req, res) => {
  try {
    const { categoryId } = req.query;
    const where = categoryId ? { CategoryId: categoryId } : {};
    const products = await Product.findAll({
      where,
      include: [{ model: Category, as: 'category' }],
    });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener productos', error: err.message });
  }
};

const getById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, {
      include: [{ model: Category, as: 'category' }],
    });
    if (!product) return res.status(404).json({ message: 'Producto no encontrado' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener producto', error: err.message });
  }
};

const create = async (req, res) => {
  try {
    const { nombre, precio, descripcion, imageUrl, CategoryId } = req.body;
    const product = await Product.create({ nombre, precio, descripcion, imageUrl, CategoryId });
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: 'Error al crear producto', error: err.message });
  }
};

const update = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: 'Producto no encontrado' });
    await product.update(req.body);
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: 'Error al actualizar producto', error: err.message });
  }
};

const remove = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: 'Producto no encontrado' });
    await product.destroy();
    res.json({ message: 'Producto eliminado' });
  } catch (err) {
    res.status(500).json({ message: 'Error al eliminar producto', error: err.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
