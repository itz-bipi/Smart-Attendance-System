const mongoose = require("mongoose");
const teacherSchema = new mongoose.Schema({
    name:{
        type:String,
        required :true
    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    subject:{
        type:String

    },
    department:{
        type:String
    },
    role:{
        type:String,
        default: "teacher"
    },
    createdAt:{
        type:Date,
        default:Date.now
    }

});

module.exports = mongoose.model("Teacher",teacherSchema);