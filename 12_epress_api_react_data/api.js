const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());

const students = [
    { id: 1, name: "mayank" },
    { id: 2, name: "bajaj" }
];

app.get("/api/students", (req, res) => {
    res.json(students);
});

app.listen(5000, () => console.log("Server running on port 5000"));