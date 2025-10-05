const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const app = express();
dotenv.config();

app.use(cors());
app.use(helmet());
app.use(
    rateLimit({
        windows: 15 * 60 * 1000,
        max: 150,
        message: "too many requests,please try again later",
    })
)
app.listen(process.env.PORT, () => {
    console.log(`server is running on port ${process.env.PORT}`);
});