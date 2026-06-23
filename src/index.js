const express = require("express");
const cors = require("cors");

const movieRoutes = require("./routes/movieRoutes");
const languageRoutes = require("./routes/languageRoutes");
const actorRoutes = require("./routes/actorRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/movies", movieRoutes);
app.use("/languages", languageRoutes);
app.use("/actors", actorRoutes);

module.exports = app;
