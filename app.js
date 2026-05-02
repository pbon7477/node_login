const express = require('express');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');


const app = express();

//Seteamos el motor de plantillas
app.set('view engine','ejs' );

//Seteamos la carpeta public para archivos estaticos
app.use( express.static('public'));

//para procesar datos enviados desde formularios
app.use( express.urlencoded({extended:true}) );
app.use( express.json() );





//seteamos variables de entorno
dotenv.config({path:'./env/.env'});

//Para poder trabajar con cookies
app.use(cookieParser());


//RUTAS
app.use('/', require('./routes/router.js'));



//middleware 404 global
app.use((req,res)=>{
    res.status(404).json({error:'Ruta no encontrada'});
    return;
});



//Para que borre el cache despues de  realizar un logout
app.use((req, res, next)=>{
    if(!req.user){
        res.header('Cache-Control','private, no-cache, no-store, must-revalidate');
        next();
    }
});



app.listen(3000, ()=>console.log('//Servidor corriendo en: http://localhost:3000/'));