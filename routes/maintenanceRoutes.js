const express = require("express");
const router = express.Router();
const Membership = require("../models/Membership");
const Book = require("../models/Book");
const User = require("../models/User");


router.get("/", (req, res) => {
    if (req.session.role !== "admin") {
        return res.redirect("/");
    }
    res.render("maintenance");
});
router.post("/add-membership", async (req, res) => {

    await Membership.create(req.body);
    res.redirect("/maintenance");
});


router.post("/update-membership",
    async (req, res) => {
        await Membership.updateOne(
            { _id: req.body.id },
            {
                endDate: req.body.endDate,
                membershipType: req.body.membershipType
            });
        res.redirect("/maintenance");
    });

router.post("/add-book", async (req, res) => {
    await Book.create(req.body);
    res.redirect("/maintenance");
});

router.post("/update-book", async (req, res) => {
    await Book.updateOne(
        { serialNo: req.body.serialNo },
        {
            status: req.body.status
        });

    res.redirect("/maintenance");
});

router.post("/add-user", async (req, res) => {

    try {

        await User.create({
            username: req.body.username,
            password: req.body.password,
            role: req.body.role,
            active: true
        });
        res.redirect("/maintenance");

    } catch (err) {
        console.log(err);
        res.send("Error Saving User");
    }

});


module.exports = router;