const db = require('../config/db');

class Cliente {
  constructor(id, nombre, cel){
    this.id=id;
    this.nombre=nombre;
    this.cel=cel;
  }

    static agregarCliente(nombreCliente,telefono) {
      console.log("Agregando");
      db.query('insert into clientes(NombreCompleto,Telefono) values(?,?)',
      [nombreCliente,telefono], (err, results) => {

      });
    }

    static insertarRegistro(idR,nombreR,telefonoR){
      console.log("Insertando");
      if (idR) {
        db.query('insert into clientes(idCliente,NombreCompleto,Telefono) values(?,?,?)',
        [idR,nombreR,telefonoR], (err, results) => {
        if (results) {
          console.log("Registro insertado");
        } else {console.log(err.message);}
        });
      } else {
        db.query('insert into clientes(NombreCompleto,Telefono) values(?,?)',
        [nombreR,telefonoR], (err, results) => {
         if (results) {
            console.log("Registro insertado");
        } else {console.log(err.message);}
        });
      }
    }

    static borrarRegistro(idR){
      console.log("Borrando");
      db.query('delete from clientes where idCliente=?',
      [idR], (err, results) => {
        if (results) {
          console.log("Registro borrado");
        }  else {console.log(err.message);}
      });
    }

    static actualizarRegistro(idR,nombreR,telefonoR){
      console.log("Actualizando");
      db.query('update clientes set NombreCompleto=?, Telefono=? where idCliente=?',
      [nombreR,telefonoR,idR], (err, results) => {
        if (results) {
          console.log("Registro actualizado");
        }  else {console.log(err.message);}
      });
    }
  }



module.exports = Cliente;