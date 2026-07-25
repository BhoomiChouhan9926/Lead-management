const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,

        trim: true
    },
    password: {
        type: String,
        required: true,
         minlength: 6
    },
    role: {
        type: String,
        enum: ["admin", "member"],
        default: "member",
    }
},
    {
        timestamps: true,
    })


    const userModel = mongoose.model('User',userSchema);


    module.exports = userModel;