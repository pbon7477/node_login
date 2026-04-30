const jwt = require('jsonwebtoken');
const bcryptjs = require('bcryptjs');
let conexion = require('../database/database.js');
const {promisify} = require('util');

//procedimiento para registrarnos
exports.register = async (req, res)=>{

    try {
        let name = req.body.name ?? '';
        let user = req.body.user ?? '';
        let email = req.body.email ?? '';
        let pass1 = req.body.pass1 ?? '';
        let pass2 = req.body.pass2 ?? '';

        if(name == '' || user == '' || email == '' || pass1 == '' || pass2 == ''){
            res.json({status:'error', message:'Debe llenar todos los campos'});
            return;
        }

        if(pass1 !== pass2){
            res.json({status:'error',message:'Los password no son iguales.'});
            return;
        }

        //Encriptamos el pass
        let passHasheado = await bcryptjs.hash(pass1,8);

        let sql = 'INSERT INTO users SET ?';
        let values = {name:name,user:user,email:email,pass:passHasheado};

        conexion.query(sql, values, (error,resutls)=>{

            if(error) {
                throw error;
                return;
            }

            res.redirect('/');
            return;
        })
        
    } catch (error) {
        console.log(error);
    }
    

}