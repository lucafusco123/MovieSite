//express backend

//imports
import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import cors from "cors";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
const JWT_SECRET = 'your-secret-key'

//create a user
import User from "./Models/User.js";
dotenv.config();


const app = express()

app.use(cors())
app.use(express.json())


//MONGODB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Connection Created"))
    .catch(err => console.log(err))


//Register The User
app.post("/register", async (req, res)=>{
    try{
        const {username, email, password} = req.body;

        //check if email exists using findOne
        const existing = await User.findOne({email});

        //if true
        if (existing){
            return res.status(409).json({
                message: "email already exists"
            })
        }
        //Hash the password for encryption
        const hashesPassword = await bcrypt.hash(password, 10)


        //create the user
        const newUser = new User({
            username,
            email,
            password: hashesPassword
        })

        await newUser.save();

        res.status(201).json({
            message: "User registered"
        })

    }catch(err){
        console.log(err)
    }
})


//get users
app.get("/users", async (req, res) =>{
    try{
        const users = await User.find().select("-password")
    
        res.json(users)
    }catch(err){
        console.log(err)
    }
})

//Login

app.post('/login', async (req, res)=>{
    try{
          const {username, password} = req.body;
    const user = await User.findOne({username})
    if(!user || !(await bcrypt.compare(password, user.password))){
        return res.status(401).json({
            message: 'invalid username or password'
        });
    }
        const token = jwt.sign(
            {userId: user._id, username: user.username},
            JWT_SECRET,
            {expiresIn: '1h'}
        )
    res.json({message: "login successful",
        token,
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    });

    }catch(err){
        console.log(err)
    }
  
});




app.listen(3500, () =>{
    console.log("App is running on port 3500")
})