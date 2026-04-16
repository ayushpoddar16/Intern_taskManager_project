require("dotenv").config();
const express = require("express");
const cors    = require("cors");
const cookieParser = require("cookie-parser");
const connectDB    = require("./config/db");
const authRoutes   = require("./routes/authRoutes");
const userRoutes   = require("./routes/userRoutes");
const errorHandler = require("./middleware/errorMiddleware");

connectDB();

const app = express();

// Core middleware
app.use(cors({ origin: "http://localhost:3000", credentials: true })); // allow cookies from React
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Routes
app.use("/api/auth",  authRoutes);
app.use("/api/users", userRoutes);

// Global error handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));