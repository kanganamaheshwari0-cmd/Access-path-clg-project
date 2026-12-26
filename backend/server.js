
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const authRoutes = require("./routes/authRoutes");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");
    
    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`AccessPath server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error.message);
  });

// Home API
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to AccessPath 2.0 Backend!"
  });
});

// Health API
app.get("/api/health", (req, res) => {
  res.json({
    status: "Success",
    message: "AccessPath server is running"
  });
});
