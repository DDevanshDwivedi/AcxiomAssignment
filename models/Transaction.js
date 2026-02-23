const mongoose = require("mongoose");

const schema = new mongoose.Schema({

    username: String,
    bookName: String,
    author: String,
    serialNo: String,
    issueDate: Date,
    returnDate: Date,
    actualReturnDate: Date,
    fine: Number,
    finePaid: Boolean,
    remarks: String,
    status: String
});

module.exports = mongoose.model(
    "Transaction",
    schema,"Transaction"
);