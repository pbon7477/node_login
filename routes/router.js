const express = require('express');
const router = express.Router();


router.get('/',(req,res)=>{
    res.render('index');
    return;
});

router.get('/login',(req,res)=>{
    res.render('login');
    return;
});


router.get('/register',(req,res)=>{
    res.render('register');
    return;
});


router.get('/test',(req,res)=>{
    res.render('test',{nombre:'Pablo Andres', message:'Quedamos en el cap 2'});
    return;
});


module.exports = router;