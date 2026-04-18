// Dependencies and Imports
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const helmet = require("helmet");
const path = require("node:path");
const indexRouter = require("./routes/indexRoutes");

// Initialize Express
const app = express();

// Middleware
app.use(cors());
app.use(morgan("dev"));
app.use(helmet());

app.use((req, res, next) => {
  console.log("we are showing that we are using middleware");
  next()
});

app.use(express.static(path.join(__dirname, "public")));

app.use("/", indexRouter);

module.exports = app;
