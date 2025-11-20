import React from "react";
import carousal1 from "../assets/carousal1.jpg";
import carousal2 from "../assets/carousal2.jpg";
import carousal3 from "../assets/carousal3.webp";
import carousal4 from "../assets/carousal4.avif";
import carousal5 from "../assets/carousal5.jpeg";
import "./Home.css";
import Navbar from "./NavBar";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <div>
          <h2 className="text-success fw-bold text-center">
            Welcome to Employee Management System
          </h2>
          <p className="text-muted text-center">
            You have successfully logged in!
          </p>
        </div>
        <div
          id="carouselExampleCaptions"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-indicators">
            {[0, 1, 2, 3, 4].map((index) => (
              <button
                key={index}
                type="button"
                data-bs-target="#carouselExampleCaptions"
                data-bs-slide-to={index}
                className={index === 0 ? "active" : ""}
              ></button>
            ))}
          </div>

          <div className="carousel-inner">
            {[carousal1, carousal2, carousal3, carousal4, carousal5].map(
              (img, i) => (
                <div
                  key={i}
                  className={`carousel-item ${i === 0 ? "active" : ""}`}
                >
                  <img src={img} className="d-block w-100" alt={`Slide ${i}`} />
                </div>
              )
            )}
          </div>

          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide="prev"
          >
            <span
              className="carousel-control-prev-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Previous</span>
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide="next"
          >
            <span
              className="carousel-control-next-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>
    </>
  );
}
