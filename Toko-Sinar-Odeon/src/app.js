require("dotenv").config();

const express = require("express");
const authRoutes = require("./routes/auth");
const produkRoutes = require("./routes/produk");
const errorHandler = require("./middleware/errorhandler");

const app = express();

app.use(express.json());

app.use("/auth", authRoutes);
app.use("/api", produkRoutes);

app.get("/", (req, res) => {
  res.send("Server OK");
});

app.use(errorHandler);

module.exports = app;
