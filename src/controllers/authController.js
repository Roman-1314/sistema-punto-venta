const Cliente = require('../models/cliente');
const Empleado = require('../models/empleado');
const Producto = require('../models/producto');
const User = require('../models/user');
const VentaDetalle = require('../models/ventaDetalle');
const Ventas = require('../models/ventas');


//Login
exports.getLogin = (req, res) => {
  res.render('login');
};

exports.postLogin = (req, res) => {
  const { username, password } = req.body;

  User.findByUsername(username,password, (user) => {
    if (!user || !password) {
      console.log('las datos '+username+', '+password+ ' no coinciden');
      res.redirect('/login');
    } else {
      req.session.user = user;
      res.redirect('/menu');
    }
  });
};

//Registrar
exports.getRegistrar = (req, res) => {
  res.render('register');
};

exports.postRegistrar = (req, res) => {
  console.log("Hola");
  const { user, telefono } = req.body;
  Cliente.agregarCliente(user,telefono);
  res.redirect('/menu');
  /*
  Cliente.findByUsername(username, (user) => {
    if (!user || !password) {
      console.log('las datos '+username+', '+password+ ' no coinciden');
      res.redirect('/login');
    } else {
      req.session.user = user;
      res.redirect('/menu');
    }
  });*/
};

//Views
exports.getManageMenu = (req, res) => {
  res.render('manageMenu');
};
exports.getManageClientes = (req, res) => {
  res.render('manageClientes');
};
exports.getManageUsuarios = (req, res) => {
  res.render('manageUsuarios');
};
exports.getManageEmpleados = (req, res) => {
  res.render('manageEmpleados');
};
exports.getManageProductos = (req, res) => {
  res.render('manageProductos');
};
exports.getManageVentas = (req, res) => {
  res.render('manageVentas');
};
exports.getManageVentaDetalle = (req, res) => {
  res.render('manageVentaDetalle');
};
exports.getCaja = (req, res) => {
  res.render('caja');
};

//Funciones
exports.postInsertar = (req, res) => {
  
  if (req.body.btnInsertar == "clientes") {
    console.log("insertando cliente")
    const {id,nombre,telefono}=req.body
    console.log("data: ",id," ",nombre," ",telefono)
    Cliente.insertarRegistro(id,nombre,telefono)
    res.redirect('/menu');
  }
  if (req.body.btnInsertar == "usuarios") {
    console.log("insertando usuario")
    const {id,nombre,contra,nivel,idE}=req.body
    User.insertarRegistro(id,nombre,contra,nivel,idE)
    res.redirect('/menu');
  }
  if (req.body.btnInsertar == "empleados") {
    console.log("insertando empleado")
    const {id,nombre,telefono,direccion}=req.body
    Empleado.insertarRegistro(id,nombre,telefono,direccion)
    res.redirect('/menu');
  }
  if (req.body.btnInsertar == "productos") {
    console.log("insertando producto")
    const {id,nombre,precio,disp}=req.body
    Producto.insertarRegistro(id,nombre,precio,disp)
    res.redirect('/menu');
  }
  if (req.body.btnInsertar == "ventas") {
    console.log("insertando venta")
    const {idV,idC,idE,fecha}=req.body
    Ventas.insertarRegistro(idV,idC,idE,fecha)
    res.redirect('/menu');
  }
  if (req.body.btnInsertar == "ventaDetalle") {
    console.log("insertando ventaDetalle")
    const {idV,idP,cantidad,precio}=req.body
    VentaDetalle.insertarRegistro(idV,idP,cantidad,precio)
    res.redirect('/menu');
  }

};

exports.postEliminar = (req, res) => {

  if (req.body.btnEliminar == "clientes") {
    console.log("eliminando cliente")
    const {id,nombre,telefono}=req.body
    Cliente.borrarRegistro(id)
    res.redirect('/menu');
  }
  if (req.body.btnEliminar == "usuarios") {
    console.log("eliminando usuario")
    const {id,nombre,contra,nivel,idE}=req.body
    User.borrarRegistro(id)
    res.redirect('/menu');
  }
  if (req.body.btnEliminar == "empleados") {
    console.log("eliminando empleado")
    const {id,nombre,telefono,direccion}=req.body
    Empleado.borrarRegistro(id)
    res.redirect('/menu');
  }
  if (req.body.btnEliminar == "productos") {
    console.log("eliminando producto")
    const {id,nombre,precio,disp}=req.body
    Producto.borrarRegistro(id)
    res.redirect('/menu');
  }
  if (req.body.btnEliminar == "ventas") {
    console.log("eliminando venta")
    const {idV,idC,idE,fecha}=req.body
    Ventas.borrarRegistro(idV)
    res.redirect('/menu');
  }
  if (req.body.btnEliminar == "ventaDetalle") {
    console.log("eliminando ventaDetalle")
    const {idV,idP,cantidad,precio}=req.body
    VentaDetalle.borrarRegistro(idV)
    res.redirect('/menu');
  }

};

exports.postActualizar = (req, res) => {
  if (req.body.btnActualizar == "clientes") {
    console.log("actualizando cliente")
    const {id,nombre,telefono}=req.body
    Cliente.actualizarRegistro(id,nombre,telefono)
    res.redirect('/menu');
  }
  if (req.body.btnActualizar == "usuarios") {
    console.log("actualizando usuario")
    const {id,nombre,contra,nivel,idE}=req.body
    User.actualizarRegistro(id,nombre,contra,nivel,idE)
    res.redirect('/menu');
  }
  if (req.body.btnActualizar == "empleados") {
    console.log("actualizando empleado")
    const {id,nombre,telefono,direccion}=req.body
    Empleado.actualizarRegistro(id,nombre,telefono,direccion)
    res.redirect('/menu');
  }
  if (req.body.btnActualizar == "productos") {
    console.log("actualizando producto")
    const {id,nombre,precio,disp}=req.body
    Producto.actualizarRegistro(id,nombre,precio,disp)
    res.redirect('/menu');
  }
  if (req.body.btnActualizar == "ventas") {
    console.log("actualizando venta")
    const {idV,idC,idE,fecha}=req.body
    Ventas.actualizarRegistro(idV,idC,idE,fecha)
    res.redirect('/menu');
  }
  if (req.body.btnActualizar == "ventaDetalle") {
    console.log("actualizando ventaDetalle")
    const {idV,idP,cantidad,precio}=req.body
    VentaDetalle.actualizarRegistro(idV,idP,cantidad,precio)
    res.redirect('/menu');
  }

};

exports.getReports = (req, res) => {
  res.render('reports');
};
exports.postReportar = (req, res) => {

};


exports.buscarProductos = async (req, res) => {
  try {
      const searchTerm = req.body.searchTerm; // Aquí deberías usar req.body directamente
      console.log("termino de busqueda: ", searchTerm);
      const productos = await Producto.find(searchTerm);
      res.json({ productos }); // Devolvemos los productos encontrados como JSON
  } catch (error) {
      console.error('Error al buscar productos:', error);
      res.status(500).json({ error: 'Hubo un error al buscar productos.' });
  }
};

// Realizar pago
exports.postRealizarPago = async (req, res) => {
  try {
      const detallesVenta = req.body.detallesVenta; // Recibimos los detalles de la venta desde el frontend
      console.log("Detalles de la venta:", detallesVenta);

      // Iterar sobre los detalles de la venta y actualizar la cantidad disponible de los productos vendidos
      for (const detalle of detallesVenta) {
          await Producto.actualizarCantidad(detalle.idProducto, detalle.cantidad);
      }

      // Aquí podrías realizar otras acciones relacionadas con la venta, como registrar la venta en la base de datos

      res.json({ message: 'Pago realizado exitosamente.' }); // Devolver una respuesta al frontend
  } catch (error) {
      console.error('Error al realizar el pago:', error);
      res.status(500).json({ error: 'Hubo un error al realizar el pago.' });
  }
};

