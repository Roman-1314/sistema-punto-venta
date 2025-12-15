const db = require('../config/db');

class User {
  static findByUsername(username,password, callback) {
    db.query('SELECT * FROM usuarios WHERE NombreUsuario =? and Contraseña=?',
    [username,password], (err, results) => {
      
      if (err) throw err;
      callback(results[0]);
    });
  }

  static insertarRegistro(idR,nombreR,contraR,nivelR,idEmpleado){
    console.log("Insertando");
    if (idR) {
      db.query('insert into usuarios(idUsuario,NombreUsuario,Contraseña,Nivel,idEmpleado) values(?,?,?,?,?)',
      [idR,nombreR,contraR,nivelR,idEmpleado], (err, results) => {
      if (results) {
        console.log("Registro insertado");
      } else {console.log(err.message);}
      });
    } else {
      db.query('insert into usuarios(NombreUsuario,Contraseña,Nivel,idEmpleado) values(?,?,?,?)',
      [nombreR,contraR,nivelR,idEmpleado], (err, results) => {
       if (results) {
          console.log("Registro insertado");
      } else {console.log(err.message);}
      });
    }
  }

  static borrarRegistro(idR){
    console.log("Borrando");
    db.query('delete from usuarios where idUsuario=?',
    [idR], (err, results) => {
      if (results) {
        console.log("Registro borrado");
      }  else {console.log(err.message);}
    });
  }

  static actualizarRegistro(idR,nombreR,contraR,nivelR,idEmpleado){
    console.log("Actualizando");
    db.query('update usuarios set NombreUsuario=?, Contraseña=?, Nivel=?, idEmpleado=?  where idUsuario=?',
    [nombreR,contraR,nivelR,idEmpleado,idR], (err, results) => {
      if (results) {
        console.log("Registro actualizado");
      }  else {console.log(err.message);}
    });
  }

}



module.exports = User;