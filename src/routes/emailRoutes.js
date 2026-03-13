const express = require('express');
const router = express.Router();
const controller = require('../controllers/emailController');
const auth = require('../middlewares/auth');
const userController=require('../controllers/userController');

//GET

router.get("/Read", auth,controller.readEmail);

//POST
router.post("/LogIn", userController.newEmail);

router.get("/SignIn", controller.SignIn)

module.exports = router;