const languageRoutes = require("./routes/languageRoutes");
const actorRoutes = require("./routes/actorRoutes");

app.use("/languages", languageRoutes);
app.use("/actors", actorRoutes);
