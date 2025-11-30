const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

connectDB();

app.get("/", (req,res) => {
    res.send("API Working");
});

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORt}`);
});