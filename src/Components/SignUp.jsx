import React, { useState } from "react";
import api from "../api";
import { Link } from "react-router-dom";
import "./SignUp.css";

function Signup() {
  const [user, setUser] = useState({ fullName: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  //Validate fields before submission

  const validate = () => {
    const newErrors = {};

    if (!user.fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    } else if (user.fullName.length < 3) {
      newErrors.fullName = "Full name must be at least 3 characters long.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!user.email) {
      newErrors.email = "Email is required.";
    } else if (!emailRegex.test(user.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!user.password) {
      newErrors.password = "Password is required.";
    } else if (user.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters long.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await api.post("/signup", user);

      // If backend returns a string
      if (typeof res.data === "string") {
        setMessage(res.data);
      }
      // If backend returns a user object
      else if (res.data && res.data.fullName) {
        setMessage(`User ${res.data.fullName} registered successfully!`);
      } else {
        setMessage("User registered successfully!");
      }
    } catch (err) {
      if (err.response && err.response.status === 409) {
        setMessage("User with this email already exists!");
      } else {
        setMessage("Server error. Please try again later.");
      }
    }
  };

  return (
    <div className="root">
      <div
        className="login-container"
        style={{ width: "420px", borderRadius: "15px" }}
      >
        <div className="text-center mb-3">
          <h3 className="text-primary fw-bold">Employee Connect</h3>
          <h5 className="text-secondary">Create Account</h5>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="Forms">
            <label>Full Name : </label>
            <input
              type="text"
              className={`form-control ${errors.fullName ? "is-invalid" : ""}`}
              name="fullName"
              placeholder="Enter your full name"
              value={user.fullName}
              onChange={handleChange}
            />
            {errors.fullName && (
              <div className="invalid-feedback">{errors.fullName}</div>
            )}
          </div>

          <div className="Forms">
            <label>User Email : </label>
            <input
              type="email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              name="email"
              placeholder="Enter your email"
              value={user.email}
              onChange={handleChange}
            />
            {errors.email && (
              <div className="invalid-feedback">{errors.email}</div>
            )}
          </div>

          <div className="Forms">
            <label>Password :</label>
            <input
              type="password"
              className={`form-control ${errors.password ? "is-invalid" : ""}`}
              name="password"
              placeholder="Enter password"
              value={user.password}
              onChange={handleChange}
            />
            {errors.password && (
              <div className="invalid-feedback">{errors.password}</div>
            )}
          </div>
          <div className="Button">
            <button type="submit">Sign Up</button>
          </div>
        </form>

        {message && (
          <div className="alert alert-info mt-3 text-center py-2">
            {message}
          </div>
        )}

        <div className="text-center mt-3">
          <p className="para">
            Already have an account?{" "}
            <Link to="/login" className="text-primary fw-semibold">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
