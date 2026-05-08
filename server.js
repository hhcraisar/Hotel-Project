require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const Razorpay = require("razorpay");
const cors = require("cors");
const path = require("path");

const app = express();

/* =========================
   Middleware
========================= */

app.use(express.json());

app.use(cors());

app.use(express.static(path.join(__dirname, "public")));

/* =========================
   MongoDB Connection
========================= */

/*
Uncomment this when MongoDB is ready
*/

// mongoose.connect(process.env.MONGO_URL, {
// useNewUrlParser: true,
// useUnifiedTopology: true
// })
// .then(() => console.log("✅ MongoDB Connected"))
// .catch(err => console.log("❌ Mongo Error:", err));

/* =========================
   Booking Schema
========================= */

const BookingSchema = new mongoose.Schema({

name: {
type: String,
required: true
},

room: {
type: String,
required: true
},

checkin: {
type: String,
required: true
},

checkout: {
type: String,
required: true
},

payment_id: {
type: String,
default: ""
}

});

const Booking = mongoose.model("Booking", BookingSchema);

/* =========================
   Razorpay Setup
========================= */

const razorpay = new Razorpay({

key_id: process.env.KEY_ID,

key_secret: process.env.KEY_SECRET

});

/* =========================
   Home Route
========================= */

app.get("/", (req, res) => {

res.sendFile(path.join(__dirname, "public", "index.html"));

});

/* =========================
   Create Razorpay Order
========================= */

app.post("/create-order", async (req, res) => {

try{

const options = {

amount: req.body.amount * 100,

currency: "INR"

};

const order = await razorpay.orders.create(options);

res.json(order);

}

catch(err){

console.log(err);

res.status(500).json({

success:false,

message:"Order creation failed"

});

}

});

/* =========================
   Save Booking
========================= */

app.post("/book", async (req, res) => {

try{

const {

name,
room,
checkin,
checkout,
payment_id

} = req.body;

/* Validation */

if(!name || !room || !checkin || !checkout){

return res.status(400).json({

success:false,

message:"Please fill all fields"

});

}

/*
MongoDB disabled currently
Temporary success response
*/

res.json({

success:true,

message:"Booking received successfully",

booking:{
name,
room,
checkin,
checkout,
payment_id
}

});

/*
Use this when MongoDB active

const booking = await Booking.create({
name,
room,
checkin,
checkout,
payment_id
});

res.json({
success:true,
booking
});

*/

}

catch(err){

console.log(err);

res.status(500).json({

success:false,

message:"Booking failed"

});

}

});

/* =========================
   Get All Bookings
========================= */

app.get("/bookings", async (req, res) => {

try{

/*
MongoDB disabled currently
Returning demo data
*/

res.json([

{
name:"Rahul Sharma",
room:"Deluxe",
checkin:"2026-05-10",
checkout:"2026-05-12"
},

{
name:"Priya Verma",
room:"Suite",
checkin:"2026-05-15",
checkout:"2026-05-17"
}

]);

/*
Use this when MongoDB active

const data = await Booking.find();

res.json(data);

*/

}

catch(err){

console.log(err);

res.status(500).json({

success:false,

message:"Failed to fetch bookings"

});

}

});

/* =========================
   Admin Login
========================= */

const ADMIN_USER = process.env.ADMIN_USER;

const ADMIN_PASS = process.env.ADMIN_PASS;

app.post("/login", (req, res) => {

const { username, password } = req.body;

if(username === ADMIN_USER && password === ADMIN_PASS){

res.json({

success:true,

message:"Login successful"

});

}

else{

res.status(401).json({

success:false,

message:"Invalid credentials"

});

}

});

/* =========================
   404 Route
========================= */

app.use((req, res) => {

res.status(404).send("404 Page Not Found");

});

/* =========================
   Server Start
========================= */

const PORT = process.env.PORT || 5000;

app.listen(5000, "0.0.0.0", () => {
  console.log("Server running on port 5000");
});

