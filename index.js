const express = require("express");
const app = express();
const port = 8080;
const path = require("path");

app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.static('public'));

app.get("/photostudio", (req, res) => {
    res.render("index.ejs");
});

app.get("/photostudio/gallery", (req, res) => {
    res.render("gallery.ejs");
});

app.get("/photostudio/contact", (req, res) => {
    res.render("contact.ejs");
});

app.get("/photostudio/about", (req, res) => {
    res.render("about.ejs");
});

app.get("/photostudio/login", (req, res) => {
    res.render("login.ejs");
});

app.get("/photostudio/photography/portrait", (req, res) => {
    res.render("portrait.ejs");
});

app.get("/photostudio/photography/pre-wedding", (req, res) => {
    res.render("prewedding.ejs");
});

app.get("/photostudio/photography/wedding", (req, res) => {
    res.render("wedding.ejs");
});

app.get("/photostudio/photography/landscap", (req, res) => {
    res.render("landscap.ejs");
});

app.get("/photostudio/photography/wildlife", (req, res) => {
    res.render("wildlife.ejs");
});

app.get("/photostudio/photography/fashion", (req, res) => {
    res.render("fashion.ejs");
});

app.get("/photostudio/booking", (req, res) => {
    res.render("booking.ejs");
});


app.listen(port, () => {
    console.log("Listening to port : 8080");
});
