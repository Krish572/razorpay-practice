const express = require("express");
const Razorpay = require("razorpay");
const dotenv = require("dotenv");
const cors = require("cors");
dotenv.config();
const razorpayInstance = require("./razorpay.js");


const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cors());


app.post("/payment", async function (req, res){
    const options = {
        amount: req.body.amount,
        currency: "INR"
    };
    const order = await razorpayInstance.orders.create(options);
    return res.status(200).json({order});
})

app.post("/payment-success", function(req, res){
    console.log(req.body);
    res.status(200).json({message: "Payment Success"});
})

app.get("/getKey", function (req, res){
    res.status(200).json({key: process.env.TEST_KEY_ID});
})

app.get("/none", function(req, res){
    res.status(200).json({message: "This is awesome"});
})

app.listen(3000, function() {
    console.log("Server is listening on port 3000");
})