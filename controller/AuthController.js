const jwt = require("jsonwebtoken");
const bcryptjs = require("bcryptjs");
let conexion = require("../database/database.js");
const { promisify } = require("util");

//procedimiento para registrarnos
exports.register = async (req, res) => {
  try {
    let name = req.body.name ?? "";
    let user = req.body.user ?? "";
    let email = req.body.email ?? "";
    let pass1 = req.body.pass1 ?? "";
    let pass2 = req.body.pass2 ?? "";

    if (name == "" || user == "" || email == "" || pass1 == "" || pass2 == "") {
      res.json({ status: "error", message: "Debe llenar todos los campos" });
      return;
    }

    if (pass1 !== pass2) {
      res.json({ status: "error", message: "Los password no son iguales." });
      return;
    }

    //Encriptamos el pass
    let passHasheado = await bcryptjs.hash(pass1, 8);

    let sql = "INSERT INTO users SET ?";
    let values = { name: name, user: user, email: email, pass: passHasheado };

    conexion.query(sql, values, (error, resutls) => {
      if (error) {
        throw error;
        return;
      }

      res.json({ status: "success", ruta: "/login" });
      return;
    });
  } catch (error) {
    console.log(error);
  }
};

exports.login = async (req, res) => {
  try {
    const user = req.body.user;
    const pass = req.body.pass;

    if (user === "" || pass === "") {
      res.render("login", {
        alert: true,
        alertTitle: "Advertencia",
        alertText: "Ingrese un usuario y password",
        alertIcon: "info",
        alertConfirmButton: true,
        alertConfirmButtonText: "Entendido",
        timer: false,
        ruta: "login",
      });
      return;
    }

    conexion.query(
      "SELECT * FROM users WHERE user = ?",
      [user],
      async (error, results) => {
        if (error) {
          throw error;
        }

        if (
          results.length == 0 ||
          !(await bcryptjs.compare(pass, results[0].pass))
        ) {
          res.render("login", {
            alert: true,
            alertTitle: "Error",
            alertText: "Usuario y/o password oncorrectas",
            alertIcon: "error",
            alertConfirmButton: true,
            alertConfirmButtonText: "Entendido",
            timer: false,
            ruta: "login",
          });
          return;
        } else {
          //inicio de session ok
          const id = results[0].id;
          const token = jwt.sign({ id: id }, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_TIME_EXPIRE,
          });

          //Configuracion del la cookie
          const cookieOptions = {
            expires: new Date(
              Date.now() + process.env.JWT_COOKIE_EXPIRE * 24 * 60 * 60 * 1000,
            ),
            httpOnly: true,
          };

          res.cookie("jwt", token, cookieOptions);
          res.render("login", {
            alert: true,
            alertTitle: "Mensaje",
            alertText: "Autenticación exitosa",
            alertIcon: "success",
            alertConfirmButton: false,
            alertConfirmButtonText: undefined,
            timer: 800,
            ruta: "",
          });
        }
      },
    );
  } catch (error) {
    console.log(error);
  }
};


exports.isAuthenticate = async (req, res, next) => {

  if (req.cookies.jwt) {
    
    try {
      const decodificada = await promisify(jwt.verify)(
        req.cookies.jwt,
        process.env.JWT_SECRET,
      );

      conexion.query(
        `SELECT * FROM users WHERE id = ?`,
        [decodificada.id],
        (error, results) => {
          if (!results) {
            return next();
          }

          req.user = results[0];
          return next();
        });

    } catch (error) {
      console.log('Error: ' + error);
      next();
    }


  } else {
    res.redirect("/login");
    return;
  }

};



exports.logout = (req, res) => {
  res.clearCookie("jwt");
  return res.redirect("/");  
};
