const express = require('express');
const router = express.Router();

const AuthController = require('../controller/AuthController.js');


router.get('/', AuthController.isAuthenticate, (req,res)=>{
    res.render('index', {user:req.user});
    return;
});

router.get('/login',(req,res)=>{
    res.render('login',{alert:false});
    return;
});

router.post('/login', AuthController.login);
router.get('/logout', AuthController.logout);




router.get('/register',(req,res)=>{
    res.render('register');
    return;
});

router.post('/register', AuthController.register);



router.get('/test', AuthController.isAuthenticate, (req,res)=>{
    res.render('test',{nombre:'Pablo Andres', message:'Quedamos en el cap 2'});
    return;
});


module.exports = router;