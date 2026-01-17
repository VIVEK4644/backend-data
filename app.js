const express = require("express");
const mongoose = require("mongoose");   
const cors = require("cors");
const app = express();


app.use(express.json());
app.use(cors());



const UserRouter = require("./src/router/UserRouter");
const EmployeeRouter = require("./src/router/EmployeeRouter");


app.use("/employee",EmployeeRouter)
app.use("/user",UserRouter);



//https://localhost:3000/user


  




mongoose.connect("mongodb://127.0.0.1:27017/userdetails").then(()=>{

    console.log("db is connected");
    
}).catch((err)=>{
    console.log("db is not connected");
    
})


const PORT = 3000
app.listen(PORT,(req,res)=>{
    console.log(`Server is Loaded ${PORT}`);   
});