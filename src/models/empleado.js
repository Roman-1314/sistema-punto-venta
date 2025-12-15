const db = require('../config/db');

class Empleado {
  constructor(id, nombre, cel, direccion){
    this.id=id;
    this.nombre=nombre;
    this.cel=cel;
    this.direccion=direccion;
  }

    static insertarRegistro(idR,nombreR,telefonoR,direccionR){
      console.log("Insertando");
      if (idR) {
        db.query('insert into empleados(idEmpleado,NombreCompleto,Telefono,Direccion) values(?,?,?,?)',
        [idR,nombreR,telefonoR,direccionR], (err, results) => {
        if (results) {
          console.log("Registro insertado");
        } else {console.log(err.message);}
        });
      } else {
        db.query('insert into empleados(NombreCompleto,Telefono,Direccion) values(?,?,?)',
        [nombreR,telefonoR,direccionR], (err, results) => {
         if (results) {
            console.log("Registro insertado");
        } else {console.log(err.message);}
        });
      }
    }

    static borrarRegistro(idR){
      console.log("Borrando");
      db.query('delete from empleados where idEmpleado=?',
      [idR], (err, results) => {
        if (results) {
          console.log("Registro borrado");
        }  else {console.log(err.message);}
      });
    }

    static actualizarRegistro(idR,nombreR,telefonoR,direccionR){
      console.log("Actualizando");
      db.query('update empleados set NombreCompleto=?, Telefono=?, Direccion=? where idEmpleado=?',
      [nombreR,telefonoR,direccionR,idR], (err, results) => {
        if (results) {
          console.log("Registro actualizado");
        }  else {console.log(err.message);}
      });
    }
  }



module.exports = Empleado;