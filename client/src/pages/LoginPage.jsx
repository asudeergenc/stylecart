import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";

function LoginPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    setMessage({
      type: "",
      text: "",
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setMessage({
        type: "error",
        text: "Please enter your email and password.",
      });
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post("http://localhost:5000/api/auth/login", {
        email: formData.email,
        password: formData.password,
      });

      localStorage.setItem("stylecart-user", JSON.stringify(response.data.user));

      setMessage({
        type: "success",
        text: "Login successful! Redirecting to homepage...",
      });

      setTimeout(() => {
        navigate("/");
      }, 900);
    } catch (error) {
      setMessage({
        type: "error",
        text:
          error.response?.data?.message ||
          "Login failed. Please check your information.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell">
      <Navbar />

      <div className="auth-page">
        <div className="auth-card panel-card">
          <div className="auth-header">
            <span className="auth-badge">Welcome back</span>

            <h1>Login to StyleCart</h1>

            <p>
              Access your account, continue shopping, and manage your favorite
              fashion pieces.
            </p>
          </div>

          {message.text && (
            <div className={`form-message ${message.type}`}>
              {message.text}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="example@email.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              className="primary-btn auth-submit-btn"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="auth-footer-text">
            Do not have an account?{" "}
            <Link to="/register">Create an account</Link>
          </p>
        </div>

        <div className="auth-side-card">
          <h2>Style meets convenience.</h2>

          <p>
            Save favorites, manage your cart, and enjoy a smoother shopping
            experience with your StyleCart account.
          </p>

          <div className="auth-feature-list">
            <span>✓ Personalized shopping</span>
            <span>✓ Database login control</span>
            <span>✓ Faster checkout</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;