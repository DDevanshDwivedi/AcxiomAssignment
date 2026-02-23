const express = require("express");

const router = express.Router();

const User = require("../models/User");

router.get("/", (req, res) => {
    res.render("login");
});

router.post("/login", async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.findOne({
            username: username,
            password: password
        });
        if (!user) {
            return res.send("Invalid Username or Password");
        }
        req.session.role = user.role;
        if (user.role === "admin") {
            res.redirect("/admin-dashboard");
        } else {
            return res.redirect("/user-dashboard");
        }
    } catch (err) {
        console.log(err);
        res.send("Error");
    }
});
router.get("/user-dashboard", (req, res) => {
    if (req.session.role !== "user") {
        return res.redirect("/");
    }
    res.render("userDashboard");
});
router.get("/user-reports", (req, res) => {
    if (req.session.role !== "user") {
        return res.redirect("/");
    }
    res.render("userReports");
});
router.get("/user-transactions", (req, res) => {
    if (req.session.role !== "user") {
        return res.redirect("/");
    }
    res.render("userTransactions");
});


router.get("/admin-dashboard", (req, res) => {
    if (req.session.role !== "admin") {
        return res.redirect("/");
    }
    res.render("adminDashboard");
});
router.get("/maintenance", (req, res) => {
    if (req.session.role !== "admin") {
        return res.redirect("/");
    }
    res.render("maintenance");
});
router.get("/membership-add", (req, res) => {
    res.render("membershipAdd");
});
router.get("/membership-update", (req, res) => {
    res.render("membershipUpdate");
});
router.get("/book-add", (req, res) => {
    res.render("bookAdd");
});
router.get("/book-update", (req, res) => {
    res.render("bookUpdate");
});
router.get("/user-add", (req, res) => {
    res.render("userAdd");
});
router.get("/user-update", (req, res) => {
    res.render("userUpdate");
});

router.get("/reports", (req, res) => {

    res.render("reports", {

        books: [],

        memberships: []

    });

});
router.get("/transactions", (req, res) => {
    if (req.session.role !== "admin") {
        return res.redirect("/");
    }
    res.render("transactions");
});
router.get("/logout", (req, res) => {
    req.session.destroy(() => {
        res.redirect("/");
    });
});
module.exports = router;