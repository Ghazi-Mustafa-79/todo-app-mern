// Core Module
const path = require("path");

// External Module
const express = require("express");
const cors = require("cors");
const { default: mongoose } = require("mongoose");
// const multer = require("multer");
const errorsController = require("./controllers/errors");
const DB_PATH =
  "mongodb+srv://pinkpanther:pinkpanther@myfirstmnagodb.3bby8yc.mongodb.net/todo?retryWrites=true&w=majority&appName=myFirstMnagoDB";

const todoItemsRouter = require("./routes/todoItemsRouter");
const app = express();

app.use(express.urlencoded());

app.use(express.json()); 
app.use(cors());

app.use("/api/todo", todoItemsRouter);

app.use(errorsController.pageNotFound);

const PORT = 3003;

mongoose
  .connect(DB_PATH)
  .then(() => {
    console.log("Connected to Mongo");
    app.listen(PORT, () => {
      console.log(`Server running on address http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Error while connecting to Mongo: ", err);
  });
