const express = require("express");

const path = require("path");

const app = express();

// Serve Static Files
app.use(express.static(path.join(__dirname, "public")));

// Route For Homepage
app.get("/", (req, res) => {

    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Port Number
const PORT = 3000;

// Start Server
app.listen(PORT, () => {

    console.log(`Server Running On http://localhost:${PORT}`);
});