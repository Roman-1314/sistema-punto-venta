const db = require('../config/db');

class VentaDetalle {
  constructor(idV, idP, cantidad, precio){
    this.idV=idV;
    this.idP=idP;
    this.cantidad=cantidad;
    this.precio=precio;
  }

    static insertarRegistro(idVR,idPR,cantidadR,precioR){
      console.log("Insertando");
      if (idVR) {
        db.query('insert into ventaDetalle(idVenta,idProducto,Cantidad,PrecioUnitario) values(?,?,?,?)',
        [idVR,idPR,cantidadR,precioR], (err, results) => {
        if (results) {
          console.log("Registro insertado");
        } else {console.log(err.message);}
        });
      } else {
        db.query('insert into ventaDetalle(idProducto,Cantidad,PrecioUnitario) values(?,?,?)',
        [idPR,cantidadR,precioR], (err, results) => {
         if (results) {
            console.log("Registro insertado");
        } else {console.log(err.message);}
        });
      }
    }

    static borrarRegistro(idVR){
      console.log("Borrando");
      db.query('delete from ventaDetalle where idVenta=?',
      [idVR], (err, results) => {
        if (results) {
          console.log("Registro borrado");
        }  else {console.log(err.message);}
      });
    }

    static actualizarRegistro(idVR,idPR,cantidadR,precioR){
      console.log("Actualizando");
      db.query('update ventaDetalle set idProducto=?, Cantidad=?, PrecioUnitario=? where idVenta=?',
      [idPR,cantidadR,precioR,idVR], (err, results) => {
        if (results) {
          console.log("Registro actualizado");
        }  else {console.log(err.message);}
      });
    }
  }



module.exports = VentaDetalle;