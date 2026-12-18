const express = require("express");
const User = require("../models/User");
const twilio = require("twilio");

const router = express.Router();

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

const verifyServiceSid = process.env.TWILIO_VERIFY_SERVICE_SID;

// SEND OTP
router.post("/send-otp", async (req, res) => {
  try {
    const { phone } = req.body;

    if (!phone || phone.length !== 10) {
      return res.status(400).json({
        message: "Valid 10-digit phone number is required",
      });
    }

    const formattedPhone = `+91${phone}`;

    const verification = await client.verify.v2
      .services(verifyServiceSid)
      .verifications.create({
        to: formattedPhone,
        channel: "sms",
      });

    res.status(200).json({
      message: "OTP sent successfully",
      status: verification.status,
    });
  } catch (error) {
    console.error("Twilio send OTP error:", error.message);
    res.status(500).json({
      message: "Failed to send OTP",
      error: error.message,
    });
  }
});

// VERIFY OTP
router.post("/verify-otp", async (req, res) => {
  try {
    const { phone, otp } = req.body;

    if (!phone || !otp) {
      return res.status(400).json({
        message: "Phone and OTP are required",
      });
    }

    const formattedPhone = `+91${phone}`;

    const verificationCheck = await client.verify.v2
      .services(verifyServiceSid)
      .verificationChecks.create({
        to: formattedPhone,
        code: otp,
      });

    if (verificationCheck.status !== "approved") {
      return res.status(401).json({
        message: "Invalid OTP",
      });
    }

    res.status(200).json({
      message: "OTP verified successfully",
      verified: true,
    });
  } catch (error) {
    console.error("Twilio verify OTP error:", error.message);
    res.status(500).json({
      message: "OTP verification failed",
      error: error.message,
    });
  }
});

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { name, phone, password } = req.body;

    if (!name || !phone || !password) {
      return res.status(400).json({
        message: "Name, phone and password are required",
      });
    }

    const existingUser = await User.findOne({ phone });

    if (existingUser) {
      return res.status(409).json({
        message: "User already exists. Please login.",
      });
    }

    const user = await User.create({
      name,
      phone,
      password,
    });

    res.status(201).json({
      message: "Account created successfully",
      user: {
        id: user._id,
        name: user.name,
        phone: user.phone,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { identifier, phone, name, password } = req.body;
    const loginValue = identifier || phone || name;

    if (!loginValue || !password) {
      return res.status(400).json({
        message: "Login ID and password are required",
      });
    }

    const user = await User.findOne({
      $or: [{ phone: loginValue }, { name: loginValue }],
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found. Please signup first.",
      });
    }

    if (user.password !== password) {
      return res.status(401).json({
        message: "Invalid password",
      });
    }

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        phone: user.phone,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

module.exports = router;