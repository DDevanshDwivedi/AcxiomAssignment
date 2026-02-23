const express = require("express");
const router = express.Router();
const Book = require("../models/Book");
const Transaction = require("../models/Transaction");


router.get("/", (req, res) => {

    if (!req.session.role) {

        return res.redirect("/");

    }
    res.render("transactions", {

        books: []

    });

});

router.post("/availability",

    async (req, res) => {

        const books = await Book.find({

            name: req.body.name

        });

        res.render("transactions", {
            books
        });
    });
router.post("/issue",

    async (req, res) => {

        await Transaction.create({
            username: req.session.username,

            bookName: req.body.name,
            author: req.body.author,
            issueDate: req.body.issueDate,
            returnDate: req.body.returnDate,
            remarks: req.body.remarks,
            status: "Issued",
            fine: 0,
            finePaid: false
        });
        await Book.updateOne(
            { serialNo: req.body.serialNo },
            { $set: { available: false } }
        );
        res.redirect("/transactions");
    });

router.post("/return",
    async (req, res) => {
        const t = await Transaction.findOne({
            serialNo: req.body.serialNo,
            status: "Issued"
        });
        if (!t) {
            return res.send("No Issue Found");

        }
        t.status = "Returned";
        t.actualReturnDate = new Date();
        await t.save();

        await Book.updateOne(
            { serialNo: req.body.serialNo },
            { $set: { available: true } }
        );
        res.redirect("/transactions");

    });

router.post("/payfine",

    async (req, res) => {
        const t = await Transaction.findById(
            req.body.id
        );
        const today = new Date();
        const due = new Date(t.returnDate);
        let fine = 500;

        t.fine = fine;
        t.finePaid = true;
        await t.save();
        res.redirect("/transactions");
    });


module.exports = router;