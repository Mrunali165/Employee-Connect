import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "./NavBar";
import Footer from "./Footer";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import "./ContactUs.css";

export default function ContactUs() {
  // STATE VARIABLES
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // FORM SUBMIT FUNCTION
  const handleSubmit = async (e) => {
    e.preventDefault();

    const feedback = {
      name,
      email,
      message,
    };

    try {
      const response = await fetch("http://localhost:8080/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(feedback),
      });

      if (response.ok) {
        alert("Feedback submitted successfully!");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        alert("Something went wrong!");
      }
    } catch (error) {
      console.error(error);
      alert("Server error!");
    }
  };

  return (
    <>
      <Navbar />

      <div className="contact-container">
        {/* Header Section */}
        <motion.header
          className="contact-header"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1>Contact Us</h1>
          <p>
            We’d love to hear from you. Reach out for any queries or support.
          </p>
        </motion.header>

        {/* Contact Info Section */}
        <motion.section
          className="contact-info-section"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="info-card">
            <Mail className="info-icon" />
            <h3>Email</h3>
            <p>support@employeeconnect.com</p>
          </div>

          <div className="info-card">
            <Phone className="info-icon" />
            <h3>Phone</h3>
            <p>+91 98765 43210</p>
          </div>

          <div className="info-card">
            <MapPin className="info-icon" />
            <h3>Address</h3>
            <p>Pune, Maharashtra, India</p>
          </div>
        </motion.section>

        {/* Contact Form Section */}
        <motion.section
          className="contact-form-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2>Send Us a Message</h2>

          <form className="contact-form" onSubmit={handleSubmit}>
            <motion.input
              type="text"
              placeholder="Your Name"
              required
              className="input-box"
              value={name}
              onChange={(e) => setName(e.target.value)}
              whileFocus={{ scale: 1.03 }}
            />

            <motion.input
              type="email"
              placeholder="Your Email"
              required
              className="input-box"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              whileFocus={{ scale: 1.03 }}
            />

            <motion.textarea
              placeholder="Your Message"
              rows="5"
              required
              className="input-box textarea"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              whileFocus={{ scale: 1.03 }}
            />

            <motion.button
              type="submit"
              className="send-btn"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              Send Message <Send size={18} />
            </motion.button>
          </form>
        </motion.section>

        {/* Footer Message */}
        <motion.div
          className="contact-bottom"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <p>We value your feedback and are here to assist you anytime!</p>
        </motion.div>
      </div>

      <Footer />
    </>
  );
}
