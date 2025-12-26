const express = require("express");
const Razorpay = require("razorpay");
const dotenv = require("dotenv");
const cors = require("cors");
const crypto = require("crypto");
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
    const {razorpay_payment_id, razorpay_order_id, razorpay_signature} = req.body;
    const body = razorpay_order_id + "|" + razorpay_payment_id ;
    const expected_signature = crypto.createHmac("sha256", process.env.TEST_KEY_SECRET).update(body.toString()).digest("hex");
    if(razorpay_signature !== expected_signature){
        return res.status(404).json({message: "Payment failed"});
    }
    return res.redirect(`http://localhost:5173/paymentSuccess?reference=${razorpay_payment_id}`);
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