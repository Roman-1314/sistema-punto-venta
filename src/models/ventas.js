const db = require('../config/db');

class Ventas {
  constructor(idV, idC, idE, fecha){
    this.idV=idV;
    this.idC=idC;
    this.idE=idE;
    this.fecha=fecha;
  }

    static insertarRegistro(idVR,idCR,idER,fechaR){
      console.log("Insertando");
      if (idVR) {
        db.query('insert into ventas(idVenta,idCliente,idEmpleado,Fecha) values(?,?,?,?)',
        [idVR,idCR,idER,fechaR], (err, results) => {
        if (results) {
          console.log("Registro insertado");
        } else {console.log(err.message);}
        });
      } else {
        db.query('insert into ventas(idCliente,idEmpleado,Fecha) values(?,?,?)',
        [idCR,idER,fechaR], (err, results) => {
         if (results) {
            console.log("Registro insertado");
        } else {console.log(err.message);}
        });
      }
    }

    static borrarRegistro(idVR){
      console.log("Borrando");
      db.query('delete from ventas where idVenta=?',
      [idVR], (err, results) => {
        if (results) {
          console.log("Registro borrado");
        }  else {console.log(err.message);}
      });
    }

    static actualizarRegistro(idVR,idCR,idER,fechaR){
      console.log("Actualizando");
      db.query('update ventas set idCliente=?, idEmpleado=?, Fecha=? where idVenta=?',
      [idCR,idER,fechaR,idVR], (err, results) => {
        if (results) {
          console.log("Registro actualizado");
        }  else {console.log(err.message);}
      });
    }
  }

module.exports = Ventas;