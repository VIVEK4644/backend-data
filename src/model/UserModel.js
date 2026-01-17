const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const userSchema = new Schema({
    name: {
        type: String
    },
    age: {
        type: Number
    },
    email : {
        type: String 
    },
    password : {
        type : String
    }
});

// Export the Mongoose model
module.exports = mongoose.model("User", userSchema);

