import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";

// Import Models
import User from "./models/UserSchema.js";
import Doctor from "./models/DoctorSchema.js";
import Booking from "./models/BookingSchema.js";
import Review from "./models/ReviewSchema.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// --- Routes --- //

// Health Check
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

// --- Users --- //

// Signup
app.post("/users", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email: email.trim().toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      name,
      email: email.trim().toLowerCase(),
      password: hashedPassword,
    });

    await newUser.save();
    res.status(201).json({ message: "Signup successful", user: newUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Login
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Incorrect password" });

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get all users
app.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// --- Doctors --- //
app.get("/doctors", async (req, res) => {
  const doctors = await Doctor.find();
  res.json(doctors);
});

app.post("/doctors", async (req, res) => {
  const newDoctor = new Doctor(req.body);
  await newDoctor.save();
  res.json(newDoctor);
});

app.get("/doctors/:id", async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id)
      .populate("reviews")
      .populate("appointments");
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });
    res.json(doctor);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// --- Bookings --- //
app.get("/bookings", async (req, res) => {
  const bookings = await Booking.find().populate("doctor").populate("user");
  res.json(bookings);
});

// ✅ Fixed booking route
app.post("/bookings", async (req, res) => {
  try {
    const { doctorId, userId, appointmentDate, timeSlot, ticketPrice } = req.body;

    if (!doctorId || !userId || !appointmentDate || !timeSlot) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newBooking = new Booking({
      doctor: doctorId,
      user: userId,
      appointmentDate,
      timeSlot,
      ticketPrice,
      status: "pending",
      isPaid: true,
    });

    await newBooking.save();

    await Doctor.findByIdAndUpdate(doctorId, { $push: { appointments: newBooking._id } });
    await User.findByIdAndUpdate(userId, { $push: { appointments: newBooking._id } });

    res.status(201).json({ message: "Booking created successfully", booking: newBooking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create booking", error: err.message });
  }
});

// --- Reviews --- //
app.get("/reviews", async (req, res) => {
  const reviews = await Review.find().populate("doctor").populate("user");
  res.json(reviews);
});

app.post("/reviews", async (req, res) => {
  const newReview = new Review(req.body);
  await newReview.save();
  res.json(newReview);
});

// --- MongoDB Connect ---
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.log(err));
