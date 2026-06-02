const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const otpStore = {};

app.post("/create", (req, res) => {
const { message } = req.body;

const otp = Math.floor(1000 + Math.random() * 9000).toString();

otpStore[otp] = message;

res.json({ otp });
});

app.post("/get", (req, res) => {
const { otp } = req.body;

if (otpStore[otp]) {
res.json({
success: true,
message: otpStore[otp]
});
} else {
res.json({
success: false
});
}
});

app.listen(process.env.PORT || 3000, () => {
console.log("Server running");
});
