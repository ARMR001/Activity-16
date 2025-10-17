const express = require("express");
const session = require("express-session");
const path = require("path");

const app = express();
const PORT = 8000;

const quotes = [
  "Keep pushing forward!",
  "You are doing great!",
  "One step at a time.",
  "Believe in yourself!",
  "Stay positive and strong!",
];

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(
  session({
    secret: "mySecretKey",
    resave: false,
    saveUninitialized: true,
  })
);

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  if (req.session.views == null || req.session.views === 0) {
    // First visit or just after reset
    req.session.views = 1;
    req.session.quote = quotes[Math.floor(Math.random() * quotes.length)];
  } else {
    req.session.views += 1;
  }

  res.render("index", {
    views: req.session.views,
    quote: req.session.quote,
  });
});

app.get("/repeat", (req, res) => {
  if (!req.session.views || !req.session.quote) {
    req.session.views = 1;
    req.session.quote = quotes[Math.floor(Math.random() * quotes.length)];
  }

  res.render("index", {
    views: req.session.views,
    quote: req.session.quote,
  });
});

app.post("/reset", (req, res) => {
  req.session.views = 0;
  req.session.quote = quotes[Math.floor(Math.random() * quotes.length)];
  res.redirect("/");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
