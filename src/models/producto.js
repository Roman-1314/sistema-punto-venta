const db = require('../config/db');

class Producto {
  constructor(id, nombre, precio, disp){
    this.id=id;
    this.nombre=nombre;
    this.precio=precio;
    this.disp=disp;
  }

    static insertarRegistro(idR,nombreR,precioR,dispR){
      console.log("Insertando");
      if (idR) {
        db.query('insert into productos(idProducto,NombreProducto,Precio,CantDisp) values(?,?,?,?)',
        [idR,nombreR,precioR,dispR], (err, results) => {
        if (results) {
          console.log("Registro insertado");
        } else {console.log(err.message);}
        });
      } else {
        db.query('insert into productos(NombreProducto,Precio,CantDisp) values(?,?,?)',
        [nombreR,precioR,dispR], (err, results) => {
         if (results) {
            console.log("Registro insertado");
        } else {console.log(err.message);}
        });
      }
    }

    static borrarRegistro(idR){
      console.log("Borrando");
      db.query('delete from productos where idProducto=?',
      [idR], (err, results) => {
        if (results) {
          console.log("Registro borrado");
        }  else {console.log(err.message);}
      });
    }

    static actualizarRegistro(idR,nombreR,precioR,dispR){
      console.log("Actualizando");
      db.query('update productos set NombreProducto=?, Precio=?, CantDisp=? where idProducto=?',
      [nombreR,precioR,dispR,idR], (err, results) => {
        if (results) {
          console.log("Registro actualizado");
        }  else {console.log(err.message);}
      });
    }

    static find(searchTerm) {
      return new Promise((resolve, reject) => {
          const query = `SELECT * FROM productos WHERE NombreProducto LIKE '%${searchTerm}%' OR idProducto LIKE '%${searchTerm}%'`;
          console.log("Consulta SQL:", query); // Agregar esta línea para imprimir la consulta SQL en la consola
          db.query(query, (err, productos) => {
              if (err) {
                  console.error('Error al buscar productos:', err);
                  reject(err);
              } else {
                  resolve(productos);
              }
          });
      });
  }

  static actualizarCantidad(idProducto, cantidadVendida) {
    return new Promise((resolve, reject) => {
        // Consulta para actualizar la cantidad disponible del producto
        const query = `UPDATE productos SET CantDisp = CantDisp - ${cantidadVendida} WHERE idProducto = ${idProducto}`;
        console.log("Consulta SQL:", query); // Agregar esta línea para imprimir la consulta SQL en la consola
        db.query(query, (err, result) => {
            if (err) {
                console.error('Error al actualizar la cantidad del producto:', err);
                reject(err);
            } else {
                console.log('Cantidad del producto actualizada exitosamente');
                resolve(result);
            }
        });
    });
}
  
}

module.exports = Producto;