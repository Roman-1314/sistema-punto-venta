const express = require('express');
const router = express.Router();
const CajaController = require('../controllers/cajaController');

// Ruta para buscar productos
router.get('/productoModel', CajaController.buscarProductos);

// Agrega otras rutas relacionadas con la caja aquí si las necesitas

module.exports = router;