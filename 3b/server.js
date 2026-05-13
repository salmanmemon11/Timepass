const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

const studentRoutes = require("./routes/studentRoutes");

const app = express();

const PORT = 3000;


// MIDDLEWARE
app.use(cors());

app.use(express.json());


// DATABASE CONNECTION
mongoose.connect("mongodb://127.0.0.1:27017/studentdb")

  .then(() => {

    console.log("MongoDB Connected Successfully");

  })

  .catch((error) => {

    console.log(error);

  });


// ROUTES
app.use("/api", studentRoutes);


// SERVER
app.listen(PORT, () => {

  console.log(`Server running at http://localhost:${PORT}`);

});