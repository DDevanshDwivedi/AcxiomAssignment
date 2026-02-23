const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    username: String,
    password: String,
    role: String,
    active:Boolean

});

module.exports = mongoose.model("User", userSchema, "User");