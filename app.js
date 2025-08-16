require("dotenv").config();
const express = require("express");
const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
    res.status(200).json({ msg: "Server is running!" })
})

const _PORT = process.env.PORT;

app.listen(_PORT, () => {
    console.log(`Server is running on http:localhost:${_PORT}`)
});