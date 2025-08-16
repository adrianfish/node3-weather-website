const express = require("express");
const path = require("path");
const hbs = require("hbs");
const geocode = require("../utils/geocode.js");
const forecast = require("../utils/forecast.js");

const app = express();
const port = process.env.PORT || 3000;

// Setup static file location
app.use(express.static(path.join(__dirname, "../public")));

// Setup Handlebars
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "../templates/views"));
hbs.registerPartials(path.join(__dirname, "../templates/partials"));

app.get("/", (req, res) => {
  res.render("index", { title: "Weather", name: "Adrian Fish" });
});

app.get("/about", (req, res) => {
  res.render("about", { title: "About Me", name: "Adrian Fish" });
});

app.get("/help", (req, res) => {
  res.render("help", { title: "Help", name: "Adrian Fish", message: "Some useful help" });
});

app.get("/help/*", (req, res) => {
  res.render("404", { title: "404", name: "Adrian Fish", message: "Help article not found" });
});

app.get("/weather", (req, res) => {

  const { address } = req.query;

  if (!address) {
    return res.send({ error: "No address provided" });
  }

  geocode(address, (error, { address, latitude, longitude } = {}) => {

    if (error) return res.send({ error });

    forecast(latitude, longitude, (error, { description, temp, feelslike } = {}) => {

      if (error) return res.send({ error });

      res.send({ address, description, temp, feelslike });
    });
  });
});

app.get("*", (req, res) => {
  res.render("404", { title: "404", name: "Adrian Fish", message: "Page not found" });
});

app.listen(port, () => {
  console.log("Server is up on port 3000");
});
