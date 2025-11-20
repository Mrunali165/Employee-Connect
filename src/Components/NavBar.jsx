import React from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./NavBar.css";
export default function Navbar() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.clear();
      localStorage.removeItem("user");
      localStorage.removeItem("role");
      sessionStorage.clear();
      navigate("/");
    }
  };
  useEffect(() => {
    const storedMode = localStorage.getItem("darkMode") === "true";
    setDarkMode(storedMode);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  // useEffect(() => {
  //   if (darkMode) {
  //     document.body.classList.add("dark-mode");
  //   } else {
  //     document.body.classList.remove("dark-mode");
  //   }
  // }, [darkMode]);

  return (
    <div>
      <nav class="navbar navbar-expand-lg navbar-light bg-light">
        <div class="container-fluid">
          <a class="navbar-brand" href="#">
            EC
          </a>
          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarSupportedContent">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
              <li class="nav-item">
                <Link to="/home" className="nav-link">
                  Home
                </Link>
              </li>
              <li class="nav-item">
                <Link to="/aboutus" className="nav-link">
                  About us
                </Link>
              </li>
              <li class="nav-item">
                <Link to="/contactus" className="nav-link">
                  Contact us
                </Link>
              </li>
              <li class="nav-item">
                <Link to="/addemp" className="nav-link">
                  Add Employee
                </Link>
              </li>
              <li class="nav-item">
                <Link to="/getemployee" className="nav-link">
                  View Employee
                </Link>
              </li>
              <li class="nav-item">
                <Link to="/services" className="nav-link">
                  Services
                </Link>
              </li>
              <li class="nav-item">
                <button
                  className="btn btn-outline-danger ms-3"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </li>
              <button
                className="mode-toggle"
                onClick={() => setDarkMode(!darkMode)}
              >
                {darkMode ? " Light Mode" : " Dark Mode"}
              </button>
            </ul>
            <form class="d-flex">
              <input
                class="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
              ></input>
              <button class="btn btn-outline-success" type="submit">
                Search
              </button>
            </form>
          </div>
        </div>
      </nav>
    </div>
  );
}
