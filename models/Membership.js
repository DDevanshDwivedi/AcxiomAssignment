const mongoose = require("mongoose");

const membershipSchema = new mongoose.Schema({

    firstName: String,
    lastName: String,
    contact: String,
    address: String,
    aadhar: String,

    startDate: Date,
    endDate: Date,

    membershipType: String

});

module.exports = mongoose.model(
    "Membership",
    membershipSchema, "Membership"
);