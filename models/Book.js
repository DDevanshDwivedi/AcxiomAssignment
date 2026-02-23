const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({

    type: String,
    name: String,
    procurementDate: Date,
    quantity: Number,
    serialNo: String,
    status: String

});

module.exports = mongoose.model(
    "Book",
    bookSchema, "Book"
);