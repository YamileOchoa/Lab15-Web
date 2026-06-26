const express = require('express');
const router = express.Router();
const { getAll, getById, create, update, remove } = require('../controllers/product.controller');
const { verifyToken, requireAdmin } = require('../middleware/auth');

router.get('/', getAll);
router.get('/:id', getById);
router.post('/', verifyToken, requireAdmin, create);
router.put('/:id', verifyToken, requireAdmin, update);
router.delete('/:id', verifyToken, requireAdmin, remove);

module.exports = router;
