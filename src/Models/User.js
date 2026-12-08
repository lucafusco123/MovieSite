import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
     email: {
        type: String,
        required: true,
        unique: true
    },
     password: {
        type: String,
        required: true
    },

})

//export module
const User = mongoose.model("User", userSchema, "Users");

export default User;