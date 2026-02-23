const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const path = require("path");

const authRoutes = require("./routes/authRoutes");

const app = express();

mongoose.connect("mongodb://127.0.0.1:27017/libraryDB")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use(session({
    secret: "library",
    resave: false,
    saveUninitialized: false

}));
app.use((req,res,next)=>{

res.locals.session = req.session;

next();

});

app.use("/", authRoutes);
const maintenanceRoutes =
require("./routes/maintenanceRoutes");

app.use("/maintenance", maintenanceRoutes);

const reportRoutes =
require("./routes/reportRoutes");

app.use("/reports",reportRoutes);

const transactionRoutes=

require("./routes/transactionRoutes");

app.use("/transactions",

transactionRoutes);

app.listen(3000, () => {
    console.log("Server running at port 3000");
});