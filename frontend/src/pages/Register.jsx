import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Login.css";

const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    setError("");

    // Basic validation
    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in all the fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    // Check if account already exists
    const existingUser = localStorage.getItem("legalUser");

    if (existingUser) {
      const savedUser = JSON.parse(existingUser);

      if (savedUser.email === email) {
        setError(
          "An account with this email already exists. Please sign in."
        );
        return;
      }
    }

    // Save user
    const user = {
      name,
      email,
      password,
    };

    localStorage.setItem("legalUser", JSON.stringify(user));

    // Redirect to login
    navigate("/");
  };

  return (
    <div className="register-page">

      {/* =====================================================
          LEFT BRAND SECTION
          ===================================================== */}

      <div className="register-left">

        <div className="register-brand">

          {/* Logo */}
          <div className="register-logo">
            ⚖️
          </div>

          {/* Project Name */}
          <h1>
            Legal Document
            <br />
            Simplifier
          </h1>

          <h3>
            AI Powered Legal Analysis
          </h3>

          <div className="register-divider"></div>

          <p>
            Simplify complex legal documents using AI.
            Understand, analyze and make informed decisions
            with confidence.
          </p>

          {/* Features */}
          <div className="register-features">

            <div className="register-feature">
              <div className="register-feature-icon">
                📄
              </div>

              <span>
                Smart Document Analysis
              </span>
            </div>

            <div className="register-feature">
              <div className="register-feature-icon">
                🛡️
              </div>

              <span>
                Risk & Clause Detection
              </span>
            </div>

            <div className="register-feature">
              <div className="register-feature-icon">
                💬
              </div>

              <span>
                AI Legal Assistant
              </span>
            </div>

          </div>

        </div>

      </div>


      {/* =====================================================
          RIGHT REGISTER SECTION
          ===================================================== */}

      <div className="register-right">

        <div className="register-card">

          <h2>
            Create Account
          </h2>

          <p className="register-subtitle">
            Create your account to start analyzing legal documents.
          </p>


          {/* Error */}
          {error && (
            <div className="register-error">
              {error}
            </div>
          )}


          <form onSubmit={handleRegister}>

            {/* Full Name */}
            <div className="register-form-group">

              <label htmlFor="name">
                Full Name
              </label>

              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                autoComplete="name"
              />

            </div>


            {/* Email */}
            <div className="register-form-group">

              <label htmlFor="email">
                Email Address
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                autoComplete="email"
              />

            </div>


            {/* Password */}
            <div className="register-form-group">

              <label htmlFor="password">
                Password
              </label>

              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                autoComplete="new-password"
              />

            </div>


            {/* Confirm Password */}
            <div className="register-form-group">

              <label htmlFor="confirmPassword">
                Confirm Password
              </label>

              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
                placeholder="Confirm your password"
                autoComplete="new-password"
              />

            </div>


            {/* Create Account */}
            <button
              type="submit"
              className="register-button"
            >
              Create Account
            </button>

          </form>


          {/* Login */}
          <div className="register-login">

            Already have an account?{" "}

            <Link to="/">
              Sign In
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Register;