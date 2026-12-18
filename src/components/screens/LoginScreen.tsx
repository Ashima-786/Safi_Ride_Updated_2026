import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldIcon } from "@/components/icons/ShieldIcon";
import {
  Phone,
  Lock,
  ChevronRight,
  Shield,
  User,
  KeyRound,
  Eye,
  EyeOff,
  ArrowLeft,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { API_ROOT } from "@/lib/apiConfig";
import { COUNTRY_CODES, formatE164, isValidInternationalPhone } from "@/lib/phone";

interface LoginScreenProps {
  onComplete: (userData: { name: string; phone: string }) => void;
  initialMode?: AuthMode;
}

type AuthMode = "login" | "signup";
type SignupStep = "phone" | "otp" | "details" | "success";

const API_BASE = `${API_ROOT}/api/auth`;

// Backend-ready API functions
async function loginUser(payload: { identifier: string; password: string }) {
  const res = await fetch(`${API_BASE}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Login failed");
  }

  return data;
}

async function registerUser(payload: {
  phone: string;
  name: string;
  password: string;
}) {
  const res = await fetch(`${API_BASE}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Registration failed");
  }

  return data;
}

async function sendOtp(phone: string) {
  const res = await fetch(`${API_BASE}/send-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to send OTP");
  }

  return data;
}

async function verifyOtp(phone: string, otp: string) {
  const res = await fetch(`${API_BASE}/verify-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone, otp }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Invalid OTP");
  }

  return data;
}

export const LoginScreen = ({ onComplete, initialMode = "login" }: LoginScreenProps) => {
  const [mode, setMode] = useState<AuthMode>(initialMode);

  // Login state
  const [identifier, setIdentifier] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  // Signup state
  const [signupStep, setSignupStep] = useState<SignupStep>("phone");
  const [countryCode, setCountryCode] = useState("+1");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [fullName, setFullName] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [signupLoading, setSignupLoading] = useState(false);
  const [signupError, setSignupError] = useState("");

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setLoginError("");
    setSignupError("");
    if (next === "signup") setSignupStep("phone");
  };

  // ---------- LOGIN ----------
  const handleLogin = async () => {
  setLoginError("");

  if (!identifier.trim()) {
    setLoginError("Enter username or phone number");
    return;
  }

  if (loginPassword.length < 6) {
    setLoginError("Password must be at least 6 characters");
    return;
  }

  setLoginLoading(true);

  try {
    const data = await loginUser({
      identifier: identifier.trim(),
      password: loginPassword,
    });

    const user = {
      name: data.user.name,
      phone: data.user.phone,
    };

    localStorage.setItem("user", JSON.stringify(user));
    onComplete(user);
  } catch (error: any) {
    setLoginError(error.message || "Login failed");
  } finally {
    setLoginLoading(false);
  }
};

  // ---------- SIGNUP ----------
  const formattedSignupPhone = formatE164(countryCode, phoneNumber);

  const handlePhoneSubmit = async () => {
    setSignupError("");

    if (!isValidInternationalPhone(formattedSignupPhone)) {
      setSignupError("Enter a valid phone number (7–15 digits)");
      return;
    }

    setSignupLoading(true);

    try {
      await sendOtp(formattedSignupPhone);
      setSignupStep("otp");
    } catch (error: any) {
      setSignupError(error.message || "Failed to send OTP");
    } finally {
      setSignupLoading(false);
    }
  };

  const handleOtpSubmit = async () => {
    setSignupError("");

    if (otp.length !== 6) {
      setSignupError("OTP must be 6 digits");
      return;
    }

    setSignupLoading(true);

    try {
      await verifyOtp(formattedSignupPhone, otp);
      setSignupStep("details");
    } catch (error: any) {
      setSignupError(error.message || "Invalid OTP");
    } finally {
      setSignupLoading(false);
    }
  };

  const handleSignupSubmit = async () => {
    setSignupError("");

    if (!fullName.trim()) {
      setSignupError("Enter your full name");
      return;
    }

    if (signupPassword.length < 6) {
      setSignupError("Password must be at least 6 characters");
      return;
    }

    if (signupPassword !== confirmPassword) {
      setSignupError("Passwords do not match");
      return;
    }

    setSignupLoading(true);

    try {
      await registerUser({
        phone: formattedSignupPhone,
        name: fullName.trim(),
        password: signupPassword,
      });

      setSignupStep("success");
    } catch (error: any) {
      setSignupError(error.message || "Registration failed");
    } finally {
      setSignupLoading(false);
    }
  };

  const goBackSignup = () => {
    setSignupError("");
    if (signupStep === "otp") setSignupStep("phone");
    else if (signupStep === "details") setSignupStep("otp");
  };

  return (
    <motion.div
      className="flex flex-col min-h-full px-6 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        {mode === "signup" && signupStep !== "phone" && signupStep !== "success" && (
          <motion.button
            onClick={goBackSignup}
            className="w-10 h-10 rounded-full bg-muted flex items-center justify-center mr-2"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft size={20} className="text-foreground" />
          </motion.button>
        )}
        <ShieldIcon size={32} />
        <span className="font-display font-bold text-lg gradient-text">SAFE RIDE AI</span>
      </div>

      {/* Mode tabs */}
      <div className="flex bg-muted/50 rounded-2xl p-1 mb-6">
        <button
          onClick={() => switchMode("login")}
          className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
            mode === "login"
              ? "bg-accent text-accent-foreground shadow"
              : "text-muted-foreground"
          }`}
        >
          Login
        </button>
        <button
          onClick={() => switchMode("signup")}
          className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
            mode === "signup"
              ? "bg-accent text-accent-foreground shadow"
              : "text-muted-foreground"
          }`}
        >
          New User Signup
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          {mode === "login" && (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25 }}
            >
              <h1 className="font-display text-3xl font-bold text-foreground mb-2">
                Welcome Back
              </h1>
              <p className="text-muted-foreground mb-6">
                Login with your username or phone number
              </p>

              {/* Identifier */}
              <div className="relative mb-4">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <User size={18} className="text-muted-foreground" />
                </div>
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Username or phone number"
                  className="w-full bg-muted/50 border border-border rounded-2xl py-4 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                />
              </div>

              {/* Password */}
              <div className="relative mb-2">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <KeyRound size={18} className="text-muted-foreground" />
                </div>
                <input
                  type={showLoginPassword ? "text" : "password"}
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full bg-muted/50 border border-border rounded-2xl py-4 pl-12 pr-12 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPassword(!showLoginPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  {showLoginPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <div className="flex justify-end mb-4">
                <button className="text-sm text-accent hover:text-accent/80 transition-colors">
                  Forgot password?
                </button>
              </div>

              {loginError && (
                <p className="text-sm text-destructive mb-3">{loginError}</p>
              )}

              <motion.button
                className="btn-primary w-full py-4 rounded-2xl text-lg font-semibold flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={handleLogin}
                disabled={loginLoading}
                whileHover={{ scale: loginLoading ? 1 : 1.02 }}
                whileTap={{ scale: loginLoading ? 1 : 0.98 }}
              >
                {loginLoading ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    <span>Logging in...</span>
                  </>
                ) : (
                  <>
                    <span>Login</span>
                    <Shield size={20} />
                  </>
                )}
              </motion.button>

              <p className="text-center text-sm text-muted-foreground mt-5">
                New user?{" "}
                <button
                  onClick={() => switchMode("signup")}
                  className="text-accent font-semibold hover:text-accent/80"
                >
                  Create account
                </button>
              </p>
            </motion.div>
          )}

          {mode === "signup" && (
            <motion.div
              key={`signup-${signupStep}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25 }}
            >
              <h1 className="font-display text-3xl font-bold text-foreground mb-2">
                {signupStep === "phone" && "Create Account"}
                {signupStep === "otp" && "Verify Your Number"}
                {signupStep === "details" && "Account Details"}
                {signupStep === "success" && "All Set!"}
              </h1>
              <p className="text-muted-foreground mb-6">
                {signupStep === "phone" && "Enter your phone number to begin"}
                {signupStep === "otp" && `We've sent a 6-digit code to ${formattedSignupPhone}`}
                {signupStep === "details" && "Set up your username and password"}
                {signupStep === "success" && "Your account has been created"}
              </p>

              {signupStep === "phone" && (
                <>
                  <div className="flex gap-2 mb-4">
                    <select
                      aria-label="Country code"
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="bg-muted/50 border border-border rounded-2xl py-4 px-3 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <div className="relative flex-1">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                        <Phone size={18} />
                      </div>
                      <input
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) =>
                          setPhoneNumber(e.target.value.replace(/[^\d+]/g, "").slice(0, 16))
                        }
                        placeholder="Phone number"
                        className="w-full bg-muted/50 border border-border rounded-2xl py-4 pl-11 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                      />
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-accent/10 rounded-xl p-4 mb-6">
                    <Lock className="text-accent shrink-0 mt-0.5" size={18} />
                    <p className="text-sm text-muted-foreground">
                      Your privacy is protected. We never share your data with third parties.
                    </p>
                  </div>

                  {signupError && (
                    <p className="text-sm text-destructive mb-3">{signupError}</p>
                  )}

                  <motion.button
                    className="btn-primary w-full py-4 rounded-2xl text-lg font-semibold flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={handlePhoneSubmit}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>{signupLoading ? "Sending OTP..." : "Send OTP"}</span>
                    <ChevronRight size={20} />
                  </motion.button>
                </>
              )}

              {signupStep === "otp" && (
                <>
                  <div className="flex gap-3 mb-6 justify-center">
                    {[...Array(6)].map((_, i) => (
                      <input
                        key={i}
                        type="text"
                        maxLength={1}
                        value={otp[i] || ""}
                        onChange={(e) => {
                          const newOtp = otp.split("");
                          newOtp[i] = e.target.value;
                          setOtp(newOtp.join(""));
                          if (e.target.value && e.target.nextElementSibling) {
                            (e.target.nextElementSibling as HTMLInputElement).focus();
                          }
                        }}
                        className="w-12 h-14 bg-muted/50 border border-border rounded-xl text-center text-xl font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                      />
                    ))}
                  </div>

                  {signupError && (
                    <p className="text-sm text-destructive mb-3 text-center">{signupError}</p>
                  )}

                  <motion.button
                    className="btn-primary w-full py-4 rounded-2xl text-lg font-semibold flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={handleOtpSubmit}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>{signupLoading ? "Verifying..." : "Verify & Continue"}</span>
                    <Shield size={20} />
                  </motion.button>
                </>
              )}

              {signupStep === "details" && (
                <div className="space-y-4">
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2">
                      <User size={18} className="text-muted-foreground" />
                    </div>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full name / Username"
                      className="w-full bg-muted/50 border border-border rounded-2xl py-4 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                    />
                  </div>

                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2">
                      <KeyRound size={18} className="text-muted-foreground" />
                    </div>
                    <input
                      type={showSignupPassword ? "text" : "password"}
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      placeholder="Create password (min 6 chars)"
                      className="w-full bg-muted/50 border border-border rounded-2xl py-4 pl-12 pr-12 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowSignupPassword(!showSignupPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                    >
                      {showSignupPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>

                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2">
                      <Lock size={18} className="text-muted-foreground" />
                    </div>
                    <input
                      type={showSignupPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm password"
                      className="w-full bg-muted/50 border border-border rounded-2xl py-4 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                    />
                  </div>

                  {signupError && (
                    <p className="text-sm text-destructive">{signupError}</p>
                  )}

                  <motion.button
                    className="btn-primary w-full py-4 rounded-2xl text-lg font-semibold flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                    onClick={handleSignupSubmit}
                    disabled={signupLoading}
                    whileHover={{ scale: signupLoading ? 1 : 1.02 }}
                    whileTap={{ scale: signupLoading ? 1 : 0.98 }}
                  >
                    {signupLoading ? (
                      <>
                        <Loader2 size={20} className="animate-spin" />
                        <span>Creating account...</span>
                      </>
                    ) : (
                      <>
                        <span>Create Account</span>
                        <Shield size={20} />
                      </>
                    )}
                  </motion.button>
                </div>
              )}

              {signupStep === "success" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center"
                >
                  <motion.div
                    className="w-24 h-24 rounded-full bg-success/20 flex items-center justify-center mb-6"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  >
                    <CheckCircle2 size={56} className="text-success" />
                  </motion.div>
                  <p className="text-foreground text-lg font-semibold mb-2">
                    Account created successfully
                  </p>
                  <p className="text-muted-foreground text-sm mb-8">
                    Please login to continue
                  </p>
                  <motion.button
                    className="btn-primary w-full py-4 rounded-2xl text-lg font-semibold flex items-center justify-center gap-2"
                    onClick={() => {
                      setIdentifier(phoneNumber);
                      setLoginPassword("");
                      switchMode("login");
                    }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>Go to Login</span>
                    <ChevronRight size={20} />
                  </motion.button>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Terms */}
      <p className="text-xs text-muted-foreground text-center mt-6">
        By continuing, you agree to our{" "}
        <span className="text-accent">Terms of Service</span> and{" "}
        <span className="text-accent">Privacy Policy</span>
      </p>
    </motion.div>
  );
};
