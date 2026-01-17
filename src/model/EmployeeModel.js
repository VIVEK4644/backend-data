const mongoose = require("mongoose");
const Schema = mongoose.Schema

const EmployeeModel = new Schema(
    {
        name: {
            type: String
        },
        age :{
            type :Number
        },
        gmail : {
            type : String
        },
        gender :{
            type: String
        },
        bloodgroud : {
            type : String,
            enum : ["A+","A-","B+","B-"]
        },
        hobbies :[{
            type: String 
        }]
    }

)


module.exports = mongoose.model("employee", EmployeeModel); 
