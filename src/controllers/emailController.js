const emailSchema = require('../models/emailSchema')
const jwt = require('jsonwebtoken')

exports.newEmail= async (req, res) =>{
    try{
        const {email,password} = req.body;

        const new_email= new emailSchema({
            email,
            password
        }
        )

        await new_email.save()
        res.status(201).json(new_email)
    }catch (error){
        res.status(500).json({error: "Error: Create reports", message: error})
    }
}

exports.readEmail = async (req,res) =>{
    try{
        const emails=await emailSchema.find();
        res.json(emails)
    }catch(error){
        res.status(500).json({error: "Error: Create reports", message: error})
    }


}

exports.SignIn= async (req, res)=>{
    try{

    
    const payload = {
        name:"Osmar",
        email:"jaja@gmail.com",
        passwrd:"My_long_super_secure_black_big_Password1234"
    }
    
    const token = jwt.sign(
        payload,
        process.env.JWT_SECRET,
        {expiresIn: '15m'}
        )

      res.json({
            msg: 'Login exitosa',
            token: token
        })
    }catch(error){
        res.status(500).json({error: "Error: Create usr data", message: error})
       }
}