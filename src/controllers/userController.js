const emailSchema = require('../models/emailSchema')
const userSchema = require('../models/LoginSchema')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')


exports.newEmail= async (req, res) =>{
    try{
        const {email,password} = req.body;
        
        if(!email){
            res.status(400).json("Put ur email dmbhead")
            return
        }
        if(!password){
            res.status(400).json("Put ur password dmbhead")
            return
        }

        const userExist = await userSchema.findOne({email})
        if(userExist){
            res.status(400).json("MAMOOOON hazlo bieen")
            return
        }
        salt=bcrypt.salt(10)
        encryptedPassword=bcrypt.hash(password,salt)
        const new_email= new userSchema({
            email,
            encryptedPassword
        }
        )

        
    const payload = {
        
        email:email,
        passwrd:encryptedPassword
    }
    
    const token = jwt.sign(
        payload,
        process.env.JWT_SECRET,
      { expiresIn: '15m' },
        (err, token) =>
        {
        if (err) throw err
        res.json({token})
        }
      
    )

      
        await new_email.save()
        res.status(201).json({
            msg:"tu correro es"+{new_email},
            token: token            
        })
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
        {expiresIn: '15m'},
    )

      res.json({
            msg: 'Login exitosa',
            token: token
        })
    }catch(error){
        res.status(500).json({error: "Error: Create usr data", message: error})
       }
}