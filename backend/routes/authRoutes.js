const express = require("express");
const User = require("../models/User");
const twilio = require("twilio");

const router = express.Router();

function getTwilioConfig() {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const verifyServiceSid = process.env.TWILIO_VERIFY_SERVICE_SID;

  if (!accountSid || !authToken || !verifyServiceSid) {
    return null;
  }

  return {
    client: twilio(accountSid, authToken),
    verifyServiceSid,
  };
}

/**
 * Normalizes a phone number to E.164 format (e.g. +14155552671).
 * Accepts full E.164 strings (+...), separate countryCode + phone, or legacy 10-digit numbers.
 */
function normalizePhone(rawPhone, countryCode) {
  if (!rawPhone || typeof rawPhone !== "string") return null;
  const trimmed = rawPhone.trim();

  let candidate;
  if (trimmed.startsWith("+")) {
    candidate = `+${trimmed.replace(/\D/g, "")}`;
  } else if (countryCode) {
    const dial = String(countryCode).replace(/\D/g, "");
    const local = trimmed.replace(/\D/g, "").replace(/^0+/, "");
    candidate = `+${dial}${local}`;
  } else {
    const digits = trimmed.replace(/\D/g, "");
    // Preserve backward compatibility for legacy 10-digit payloads without a country code
    candidate = digits.length === 10 ? `+91${digits}` : `+${digits}`;
  }

  if (!/^\+[1-9]\d{6,14}$/.test(candidate)) {
    return null;
  }
  return candidate;
}

// SEND OTP
router.post("/send-otp", async (req, res) => {
  try {
    const { phone, countryCode } = req.body;
    const formattedPhone = normalizePhone(phone, countryCode);

    if (!formattedPhone) {
      return res.status(400).json({
        message: "Valid international phone number (with country code) is required",
      });
    }

    const twilioConfig = getTwilioConfig();
    if (!twilioConfig) {
      return res.status(503).json({
        message: "OTP service is not configured on the server",
      });
    }

    const verification = await twilioConfig.client.verify.v2
      .services(twilioConfig.verifyServiceSid)
      .verifications.create({
        to: formattedPhone,
        channel: "sms",
      });

    res.status(200).json({
      message: "OTP sent successfully",
      phone: formattedPhone,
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
    const { phone, countryCode, otp } = req.body;
    const formattedPhone = normalizePhone(phone, countryCode);

    if (!formattedPhone || !otp) {
      return res.status(400).json({
        message: "Valid phone number and OTP are required",
      });
    }

    const twilioConfig = getTwilioConfig();
    if (!twilioConfig) {
      return res.status(503).json({
        message: "OTP service is not configured on the server",
      });
    }

    const verificationCheck = await twilioConfig.client.verify.v2
      .services(twilioConfig.verifyServiceSid)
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
    const { name, phone, countryCode, password } = req.body;
    const normalizedPhone = normalizePhone(phone, countryCode);

    if (!name || !normalizedPhone || !password) {
      return res.status(400).json({
        message: "Name, valid phone number, and password are required",
      });
    }

    const existingUser = await User.findOne({
      $or: [{ phone: normalizedPhone }, { phone: String(phone).trim() }],
    });

    if (existingUser) {
      return res.status(409).json({
        message: "User already exists. Please login.",
      });
    }

    const user = await User.create({
      name: String(name).trim(),
      phone: normalizedPhone,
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
    const { identifier, phone, countryCode, name, password } = req.body;
    const loginValue = (identifier || phone || name || "").trim();

    if (!loginValue || !password) {
      return res.status(400).json({
        message: "Login ID and password are required",
      });
    }

    const normalized = normalizePhone(loginValue, countryCode);
    const queries = [{ phone: loginValue }, { name: loginValue }];
    if (normalized) {
      queries.push({ phone: normalized });
    }

    const user = await User.findOne({ $or: queries });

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
