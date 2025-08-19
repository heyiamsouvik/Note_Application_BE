import express from "express";
import User from "../models/User.js"
import bcrypt from "bcrypt"
import jwt from 'jsonwebtoken'
import middleware from './../middleware/middleware.js';


const router = express.Router();


router.post('/register', async (req, res) => {
  

  try {
    const { name, email, password } = req.body;
    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.status(400).json({ message: 'Email already exists!' }

        );
    }
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create and save user
    const newUser = new User({ name, email, 
        password : hashedPassword });
    await newUser.save();

    res.status(201).json({ success: true,
        message: 'Account created successfully'
        // user: { id: user._id, email: user.email }
         });
    } catch (error) {
        res.status(500).json({ 
            success: false,
            message: 'Registration failed', error: error.message });
  }
});


router.post('/login', async (req, res) => {
  

  try {
    const {  email, password } = req.body;
    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
        return res.status(400).json({ message: 'User not exists!' }

        );
    }
    const checkPassword = await bcrypt.compare(password, user.password)

    if(!checkPassword){
        return res.status(400).json({ message: 'Wrong Credentials' })


    }
    const token = jwt.sign({id: user._id }, process.env.JWT_SECRET,{
        expiresIn: "5h"
    })

   

    res.status(201).json({ success: true,
        token,
        message: 'login successfully',
        user: {
            name: user.name
        },
         });
    } catch (error) {
        res.status(500).json({ 
            success: false,
            message: 'error in login', error: error.message });
  }
});

router.get('/verify',middleware,async (req, res) => {
    return res.status(200).json({success: true, user : req.user})

})


export default router;
