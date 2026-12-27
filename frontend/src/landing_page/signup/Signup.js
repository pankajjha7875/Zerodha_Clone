import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";

export default function ZerodhaSignup() {
  const [searchParams] = useSearchParams();
  const initialMode = searchParams.get("mode");

  const [authTab, setAuthTab] = useState(
    initialMode === "login" || initialMode === "register" ? initialMode : "login"
  );
  const [mobileNumber, setMobileNumber] = useState("");
  const [step, setStep] = useState("input"); // 'input' | 'otp' | 'success'
  const [otp, setOtp] = useState(["", "", "", ""]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authSuccess, setAuthSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const apiUrl = (
    process.env.REACT_APP_API_URL || "http://localhost:3002"
  ).replace(/\/+$/, "");
  const dashboardUrl = (
    process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3001"
  ).replace(/\/+$/, "");

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    axios
      .get(`${apiUrl}/api/auth/me`, {
        withCredentials: true,
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })
      .then((res) => setCurrentUser(res.data?.user || null))
      .catch(() => setCurrentUser(null));
  }, [apiUrl]);

  const handleMobileSubmit = (e) => {
    e.preventDefault();
    if (mobileNumber.length === 10) {
      setStep("otp");
    }
  };

  const handleOtpChange = (index, value) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 3) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        if (nextInput) nextInput.focus();
      }
    }
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    if (otp.join("").length === 4) {
      setStep("success");
    }
  };

  const redirectToDashboard = (token) => {
    if (token) {
      localStorage.setItem("auth_token", token);
      window.location.href = `${dashboardUrl}/#token=${encodeURIComponent(token)}`;
      return;
    }
    window.location.href = dashboardUrl;
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError("");
    setAuthSuccess("");
    setSubmitting(true);
    try {
      if (authTab === "login") {
        const res = await axios.post(
          `${apiUrl}/api/auth/login`,
          { email, password },
          { withCredentials: true }
        );
        redirectToDashboard(res.data?.token);
      } else {
        await axios.post(
          `${apiUrl}/api/auth/signup`,
          { name, email, password },
          { withCredentials: true }
        );
        const res = await axios.post(
          `${apiUrl}/api/auth/login`,
          { email, password },
          { withCredentials: true }
        );
        redirectToDashboard(res.data?.token);
      }
    } catch (err) {
      if (err?.response?.data?.message) {
        setAuthError(err.response.data.message);
      } else if (
        apiUrl.includes("localhost") &&
        window.location.hostname !== "localhost" &&
        window.location.hostname !== "127.0.0.1"
      ) {
        setAuthError(
          "REACT_APP_API_URL is not set for this Render Static Site build. Set REACT_APP_API_URL to your backend URL in Render and redeploy with Clear Build Cache."
        );
      } else {
        setAuthError(
          `Could not connect to authentication server (${apiUrl}). Check that the backend is awake and CLIENT_URL allows ${window.location.origin}.`
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post(
        `${apiUrl}/api/auth/logout`,
        {},
        { withCredentials: true }
      );
    } catch {
      // Ignore errors
    }
    localStorage.removeItem("auth_token");
    setCurrentUser(null);
  };

  return (
    <div style={styles.page}>
      <main style={styles.container}>
        <div style={styles.heroImageContainer}>
          <img
            src="media/images/signup (2).png"
            alt="Zerodha Account Opening"
            style={styles.heroImage}
            onError={(e) => {
              e.target.src =
                "https://zerodha.com/static/images/account_open.png";
            }}
          />
        </div>

        <div style={styles.formCard}>
          {currentUser && (
            <div style={styles.loggedInBox}>
              <p style={{ margin: "0 0 8px 0", fontSize: "14px" }}>
                Signed in as <strong>{currentUser.name}</strong> (
                {currentUser.email})
              </p>
              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  type="button"
                  onClick={() => {
                    redirectToDashboard(localStorage.getItem("auth_token"));
                  }}
                  style={styles.button}
                >
                  Open Kite Dashboard
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  style={{ ...styles.tab, flex: "0 0 auto", padding: "0 14px" }}
                >
                  Logout
                </button>
              </div>
            </div>
          )}

          <div style={styles.tabRow}>
            <button
              type="button"
              onClick={() => {
                setAuthTab("login");
                setAuthError("");
              }}
              style={authTab === "login" ? styles.activeTab : styles.tab}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthTab("register");
                setAuthError("");
              }}
              style={authTab === "register" ? styles.activeTab : styles.tab}
            >
              Create Account
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthTab("otp");
                setAuthError("");
              }}
              style={authTab === "otp" ? styles.activeTab : styles.tab}
            >
              Mobile OTP
            </button>
          </div>

          {authTab === "otp" && step === "input" && (
            <>
              <h1 style={styles.heading}>Signup now</h1>
              <p style={styles.subheading}>
                Or track your existing application
              </p>

              <form onSubmit={handleMobileSubmit}>
                <div style={styles.inputWrapper}>
                  <div style={styles.countryCode}>
                    <span role="img" aria-label="India">
                      🇮🇳
                    </span>{" "}
                    +91
                  </div>
                  <input
                    type="tel"
                    placeholder="Your 10 digit mobile number"
                    maxLength={10}
                    value={mobileNumber}
                    onChange={(e) =>
                      setMobileNumber(e.target.value.replace(/\D/g, ""))
                    }
                    style={styles.input}
                    required
                  />
                </div>

                <p style={styles.disclaimer}>
                  You will receive an OTP on your mobile number for
                  verification. By continuing, you agree to the Zerodha{" "}
                  <a
                    href="https://zerodha.com/terms-and-conditions/"
                    target="_blank"
                    rel="noreferrer"
                    style={styles.link}
                  >
                    terms
                  </a>{" "}
                  &amp;{" "}
                  <a
                    href="https://zerodha.com/privacy-policy/"
                    target="_blank"
                    rel="noreferrer"
                    style={styles.link}
                  >
                    privacy policy
                  </a>
                  .
                </p>

                <button type="submit" style={styles.button}>
                  Continue
                </button>
              </form>
            </>
          )}

          {authTab === "otp" && step === "otp" && (
            <>
              <h1 style={styles.heading}>Enter OTP</h1>
              <p style={styles.subheading}>Sent to +91 {mobileNumber}</p>

              <form onSubmit={handleOtpSubmit}>
                <div style={styles.otpWrapper}>
                  {otp.map((digit, idx) => (
                    <input
                      key={idx}
                      id={`otp-${idx}`}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      style={styles.otpBox}
                      required
                    />
                  ))}
                </div>

                <button type="submit" style={styles.button}>
                  Verify OTP
                </button>

                <button
                  type="button"
                  onClick={() => setStep("input")}
                  style={styles.backButton}
                >
                  Change Mobile Number
                </button>
              </form>
            </>
          )}

          {authTab === "otp" && step === "success" && (
            <div style={{ textAlign: "center" }}>
              <h1 style={{ ...styles.heading, color: "#2e7d32" }}>
                Verification Successful!
              </h1>
              <p style={styles.subheading}>
                Continue by logging in or creating your Kite account.
              </p>
              <button
                type="button"
                onClick={() => setAuthTab("register")}
                style={{ ...styles.button, marginBottom: "10px" }}
              >
                Create Account to Open Kite
              </button>
              <button
                type="button"
                onClick={() => {
                  setStep("input");
                  setMobileNumber("");
                  setOtp(["", "", "", ""]);
                }}
                style={styles.backButton}
              >
                Start Over
              </button>
            </div>
          )}

          {(authTab === "login" || authTab === "register") && (
            <>
              <h1 style={styles.heading}>
                {authTab === "login" ? "Login to Kite" : "Create Account"}
              </h1>
              <p style={styles.subheading}>
                {authTab === "login"
                  ? "Access your trading dashboard"
                  : "Register with your email"}
              </p>

              {authError && (
                <p style={{ color: "#d32f2f", fontSize: "13px" }}>{authError}</p>
              )}
              {authSuccess && (
                <p style={{ color: "#2e7d32", fontSize: "13px" }}>
                  {authSuccess}
                </p>
              )}

              <form onSubmit={handleAuthSubmit}>
                {authTab === "register" && (
                  <input
                    type="text"
                    placeholder="Full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={styles.plainInput}
                    required
                  />
                )}
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={styles.plainInput}
                  required
                />
                <input
                  type="password"
                  placeholder="Password (min 8 chars)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={styles.plainInput}
                  minLength={8}
                  required
                />
                <button
                  type="submit"
                  style={styles.button}
                  disabled={submitting}
                >
                  {submitting
                    ? "Please wait..."
                    : authTab === "login"
                    ? "Login"
                    : "Create Account & Login"}
                </button>
              </form>
            </>
          )}
        </div>
      </main>

      <footer style={styles.featuresBanner}>
        <h2 style={styles.featuresTitle}>Unbeatable pricing</h2>
        <div style={styles.featuresGrid}>
          <div style={styles.featureItem}>
            <h3 style={styles.featureStat}>₹0</h3>
            <p style={styles.featureDesc}>
              Free equity delivery and direct mutual funds
            </p>
          </div>
          <div style={styles.featureItem}>
            <h3 style={styles.featureStat}>₹20</h3>
            <p style={styles.featureDesc}>Intraday and F&amp;O trades</p>
          </div>
          <div style={styles.featureItem}>
            <h3 style={styles.featureStat}>₹0</h3>
            <p style={styles.featureDesc}>Free account opening for equity</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

const styles = {
  page: {
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif",
    color: "#444",
    backgroundColor: "#fff",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  container: {
    maxWidth: "960px",
    margin: "50px auto",
    padding: "0 20px",
    display: "flex",
    gap: "60px",
    alignItems: "center",
    justifyContent: "center",
  },
  heroImageContainer: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
  },
  heroImage: {
    width: "100%",
    maxWidth: "420px",
  },
  formCard: {
    flex: 1,
    maxWidth: "380px",
  },
  loggedInBox: {
    padding: "12px",
    marginBottom: "16px",
    borderRadius: "4px",
    backgroundColor: "#eef6ee",
    border: "1px solid #c8e6c9",
  },
  tabRow: {
    display: "flex",
    gap: "8px",
    marginBottom: "18px",
  },
  tab: {
    flex: 1,
    padding: "8px",
    fontSize: "13px",
    border: "1px solid #e0e0e0",
    background: "#f9f9f9",
    color: "#666",
    borderRadius: "3px",
    cursor: "pointer",
  },
  activeTab: {
    flex: 1,
    padding: "8px",
    fontSize: "13px",
    border: "1px solid #387ed1",
    background: "#eef4fe",
    color: "#387ed1",
    fontWeight: "600",
    borderRadius: "3px",
    cursor: "pointer",
  },
  heading: {
    fontSize: "30px",
    fontWeight: "500",
    color: "#444",
    marginBottom: "8px",
  },
  subheading: {
    fontSize: "15px",
    color: "#9b9b9b",
    marginBottom: "28px",
  },
  inputWrapper: {
    position: "relative",
    marginBottom: "16px",
    display: "flex",
    alignItems: "center",
  },
  countryCode: {
    position: "absolute",
    left: "12px",
    fontSize: "14px",
    color: "#666",
    display: "flex",
    alignItems: "center",
    gap: "4px",
    pointerEvents: "none",
  },
  input: {
    width: "100%",
    padding: "12px 12px 12px 70px",
    fontSize: "15px",
    border: "1px solid #e0e0e0",
    borderRadius: "3px",
    outline: "none",
    boxSizing: "border-box",
  },
  plainInput: {
    width: "100%",
    padding: "12px",
    fontSize: "15px",
    border: "1px solid #e0e0e0",
    borderRadius: "3px",
    outline: "none",
    boxSizing: "border-box",
    marginBottom: "12px",
  },
  disclaimer: {
    fontSize: "12px",
    color: "#9b9b9b",
    lineHeight: "1.5",
    marginBottom: "24px",
  },
  link: {
    color: "#387ed1",
    textDecoration: "none",
  },
  button: {
    width: "100%",
    backgroundColor: "#387ed1",
    color: "#fff",
    border: "none",
    padding: "12px",
    fontSize: "16px",
    fontWeight: "500",
    borderRadius: "3px",
    cursor: "pointer",
  },
  backButton: {
    width: "100%",
    backgroundColor: "transparent",
    color: "#666",
    border: "none",
    padding: "10px",
    fontSize: "13px",
    cursor: "pointer",
    marginTop: "10px",
  },
  otpWrapper: {
    display: "flex",
    gap: "12px",
    justifyContent: "space-between",
    marginBottom: "24px",
  },
  otpBox: {
    width: "50px",
    height: "50px",
    fontSize: "20px",
    textAlign: "center",
    border: "1px solid #e0e0e0",
    borderRadius: "4px",
    outline: "none",
  },
  featuresBanner: {
    backgroundColor: "#fbfbfb",
    borderTop: "1px solid #eee",
    padding: "40px 20px",
    textAlign: "center",
  },
  featuresTitle: {
    fontSize: "22px",
    fontWeight: "400",
    marginBottom: "30px",
    color: "#444",
  },
  featuresGrid: {
    display: "flex",
    justifyContent: "center",
    gap: "60px",
    maxWidth: "800px",
    margin: "0 auto",
  },
  featureItem: {
    flex: 1,
  },
  featureStat: {
    fontSize: "28px",
    fontWeight: "500",
    color: "#444",
    margin: "0 0 6px 0",
  },
  featureDesc: {
    fontSize: "13px",
    color: "#666",
    margin: 0,
    lineHeight: "1.4",
  },
};
