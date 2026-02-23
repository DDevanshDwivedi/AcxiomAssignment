const express = require("express");

const router = express.Router();

const Book = require("../models/Book");
const Membership = require("../models/Membership");


router.get("/", async (req, res) => {
    try {
        if (!req.session.role) {
            return res.redirect("/");
        }
        res.render("reports", {
            books: [],
            memberships: []
        });
    } catch (err) {
        console.log(err);
        res.send("Error Loading Reports");
    }

});
router.get("/books", async (req, res) => {

    try {

        if (!req.session.role) {
            return res.redirect("/");
        }
        let books = [];

        if (req.session.role === "admin") {
            books = await Book.find();
        }
        else {
            books = await Book.find({
                username: req.session.username
            });

        }
        res.render("reports", {
            books: books || [],
            memberships: []
        });
    } catch (err) {
        console.log(err);
        res.send("Book Report Error");
    }
});

router.get("/memberships", async (req, res) => {
    try {
        if (!req.session.role) {
            return res.redirect("/");
        }
        let memberships = [];

        if (req.session.role === "admin") {
            memberships = await Membership.find();
        }

        else {
            memberships = await Membership.find({
                username: req.session.username
            });
        }
        res.render("reports", {
            books: [],
            memberships: memberships || []
        });
    } catch (err) {
        console.log(err);
        res.send("Membership Report Error");
    }
});

module.exports = router;