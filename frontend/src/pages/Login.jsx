import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import SecurityBadge from "../components/SecurityBadge";

import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");

    try {
      const response = await fetch("http://localhost:8000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.detail ||
            data.message ||
            "Invalid email or password."
        );

        return;
      }

      // Store login status
      localStorage.setItem(
        "isLoggedIn",
        "true"
      );

      // Store JWT access token
      localStorage.setItem(
        "accessToken",
        data.accessToken
      );

      // Store current user
      localStorage.setItem(
        "currentUser",
        JSON.stringify(data.user)
      );

      // Go to dashboard
      navigate("/dashboard");

    } catch (error) {
      console.error("Login error:", error);

      setError(
        "Unable to connect to the server. Please make sure the backend is running."
      );
    }
  };

  return (
    <div className="auth-page">

      {/* =========================
          LEFT SIDE
      ========================= */}

      <div className="auth-left">

        <div className="auth-brand">

          <div className="auth-logo">
            ⚖️
          </div>

          <h1>
            LegalEase
          </h1>

          <h3>
            AI Powered Legal Analysis
          </h3>

          <div className="auth-divider"></div>

          <p>
            Simplify complex legal documents
            using AI. Understand, analyze and
            make informed decisions with
            confidence.
          </p>

          <div className="auth-features">

            <div className="auth-feature">

              <span className="auth-feature-icon">
                📄
              </span>

              <span>
                Smart Document Analysis
              </span>

            </div>

            <div className="auth-feature">

              <span className="auth-feature-icon">
                🛡️
              </span>

              <span>
                Risk & Clause Detection
              </span>

            </div>

            <div className="auth-feature">

              <span className="auth-feature-icon">
                💬
              </span>

              <span>
                AI Legal Assistant
              </span>

            </div>

          </div>

        </div>

      </div>


      {/* =========================
          RIGHT SIDE
      ========================= */}

      <div className="auth-right">

        <div className="auth-card">

          {/* Heading */}

          <h2>
            Welcome Back
          </h2>

          <p className="auth-subtitle">
            Sign in to your account to continue
          </p>


          {/* Error message */}

          {error && (
            <div className="auth-error">
              {error}
            </div>
          )}


          {/* =========================
              LOGIN FORM
          ========================= */}

          <form onSubmit={handleLogin}>

            {/* Email */}

            <div className="auth-form-group">

              <label htmlFor="email">
                Email Address
              </label>

              <div className="auth-input-wrapper">

                <span className="auth-input-icon">
                  ♙
                </span>

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  required
                />

              </div>

            </div>


            {/* Password */}

            <div className="auth-form-group">

              <label htmlFor="password">
                Password
              </label>

              <div className="auth-input-wrapper">

                <span className="auth-input-icon">
                  🔒
                </span>

                <input
                  id="password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? "◉" : "◌"}
                </button>

              </div>

            </div>


            {/* Remember / Forgot */}

            <div className="auth-options">

              <label className="remember-me">

                <input
                  type="checkbox"
                />

                <span>
                  Remember me
                </span>

              </label>


              <button
                type="button"
                className="forgot-password"
                onClick={() =>
                  alert(
                    "Password recovery will be added later."
                  )
                }
              >
                Forgot Password?
              </button>

            </div>


            {/* Login button */}

            <button
              type="submit"
              className="auth-button"
            >

              <span>
                ↪
              </span>

              Sign In

            </button>

          </form>


          {/* =========================
              GOOGLE LOGIN
          ========================= */}

          <div className="auth-or">

            <span></span>

            <p>
              OR
            </p>

            <span></span>

          </div>


          <button
            type="button"
            className="google-button"
            onClick={() =>
              alert(
                "Google login will be added later."
              )
            }
          >

            <span className="google-icon">
              G
            </span>

            Continue with Google

          </button>


          {/* =========================
              SECURITY BADGE
          ========================= */}

          <SecurityBadge />


          {/* =========================
              REGISTER
          ========================= */}

          <div className="auth-register">

            Don't have an account?

            {" "}

            <Link to="/register">
              Sign Up
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;