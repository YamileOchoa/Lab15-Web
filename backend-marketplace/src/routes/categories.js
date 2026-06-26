const express = require('express');
const router = express.Router();
const { getAll, create } = require('../controllers/category.controller');
const { verifyToken, requireAdmin } = require('../middleware/auth');

router.get('/', getAll);
router.post('/', verifyToken, requireAdmin, create);

module.exports = router;
