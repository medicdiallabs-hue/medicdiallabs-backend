const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

/* CONNECT DATABASE */
mongoose.connect("mongodb://127.0.0.1:27017/medicdiallabs");

/* SCHEMA */
const Booking = mongoose.model("Booking", {
  name: String,
  phone: String,
  test: String,
  address: String,
});

/* API ROUTES */

// Save booking
app.post("/book", async (req, res) => {
  const booking = new Booking(req.body);
  await booking.save();
  res.send({ message: "Booking Saved" });
});

// Get all bookings
app.get("/bookings", async (req, res) => {
  const data = await Booking.find();
  res.send(data);
});

/* START SERVER */
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});