const express = require('express');
const router = express.Router(); // Cambiamos Router por express.Router()
const authController = require('../controllers/authController'); // Corregimos la importación del controlador

router.get('/login', authController.getLogin);
router.post('/login', authController.postLogin);
router.post('/registrar', authController.postRegistrar)
router.get('/manageMenu',authController.getManageMenu)
router.get('/manageClientes',authController.getManageClientes)
router.get('/manageUsuarios',authController.getManageUsuarios)
router.get('/manageEmpleados',authController.getManageEmpleados)
router.get('/manageProductos',authController.getManageProductos)
router.get('/manageVentas',authController.getManageVentas)
router.get('/manageVentaDetalle',authController.getManageVentaDetalle)
router.get('/caja',authController.getCaja)


router.post('/insertar', authController.postInsertar)

router.post('/eliminar', authController.postEliminar)

router.post('/actualizar', authController.postActualizar)

router.get('/buscar-productos', authController.buscarProductos);
router.post('/buscar-productos', authController.buscarProductos);

router.post('/realizar-pago', authController.postRealizarPago);

router.get('/reports',authController.getReports)
router.post('/reportar', authController.postReportar)

module.exports = router;