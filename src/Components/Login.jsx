import React, { useState } from "react";
import api from "../api";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [user, setUser] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await api.post("/login", user);
      console.log("Response:", res.data);
      if (res.data.message === "Login successful" && res.status === 200) {
        const { firstname, role } = res.data;
        localStorage.setItem("user", JSON.stringify({ firstname, role }));
        setMessage(`Welcome ${role === "ADMIN" ? "Admin" : firstname}!`);
        setMessage("Login successful!");
        setTimeout(() => {
          if (role === "ADMIN") {
            navigate("/admin-dashboard");
          } else {
            navigate("/home");
          }
        }, 1000);
      } else {
        setMessage("Invalid email or password");
      }
      console.log("Response:", res.data);
    } catch (err) {
      if (err.response && err.response.status === 401) {
        setMessage("Invalid email or password");
      } else {
        setMessage("Server error. Please try again later.");
      }
    }
  };

  return (
    <div className="root">
      <div className="login-container">
        <div className="text-center mb-3">
          <h2 className="text-primary fw-bold">Employee Connect</h2>
        </div>
        <form onSubmit={handleSubmit}>
          <h2 className="text-secondary">Login</h2>
          <div className="Forms">
            <label>User Email:</label>
            <input
              type="email"
              className="form-control"
              name="email"
              placeholder="Enter your email"
              onChange={handleChange}
              required
            />
          </div>
          <div className="Forms">
            <label>Password:</label>
            <input
              type="password"
              className="form-control"
              name="password"
              placeholder="Enter your password"
              onChange={handleChange}
              required
            />
          </div>
          <div className="Button">
            <button type="submit">Login</button>
          </div>
        </form>

        {message && (
          <div
            className={`alert mt-3 text-center py-2 ${
              message.includes("successful") ? "alert-success" : "alert-danger"
            }`}
          >
            {message}
          </div>
        )}

        <div className="text-center mt-3">
          <p className="para">
            Don’t have an account?{" "}
            <Link to="/signup" className="button">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
