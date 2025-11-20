import React from "react";
import { motion } from "framer-motion";
import { Users, Briefcase, Target, Heart } from "lucide-react";
import Navbar from "./NavBar";
import "./About.css";
import EmsMission from "../assets/EmsMission.jpg";
import EmsMission1 from "../assets/EmsMission1.jpg";
import { FaLightbulb, FaHandshake, FaChartLine, FaHeart } from "react-icons/fa";
import Footer from "./Footer";

export default function About() {
  return (
    <>
      <Navbar />
      <div className="about-container">
        {/* Header */}
        <motion.header
          className="about-header"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1>About Our Employee Connect</h1>
          <p>
            Empowering organizations to manage their workforce efficiently and
            effectively with advanced tools and intuitive design.
          </p>
          <p className="text-gray-500 mt-2">
            A single platform to handle employees, departments, and performance
            seamlessly.
          </p>
        </motion.header>

        {/* Mission Section */}
        <motion.section
          className="about-section mission"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="about-content">
            <div className="about-text">
              <div className="about-icon">
                <Target size={50} color="#007bff" />
              </div>
              <h2>Our Mission</h2>
              <p>
                Our mission is to simplify employee management by providing a
                user-friendly platform where administrators can easily track,
                manage, and analyze workforce performance in real-time. We help
                businesses focus on growth while we handle the operations.
              </p>
            </div>
            <div className="about-image">
              <img src={EmsMission} alt="Our Mission" />
            </div>
          </div>
        </motion.section>

        {/* Vision Section */}
        <motion.section
          className="about-section vision"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="about-content reverse">
            <div className="about-image">
              <img src={EmsMission1} alt="Our Vision" />
            </div>
            <div className="about-text">
              <div className="about-icon">
                <Briefcase size={50} color="#007bff" />
              </div>
              <h2>Our Vision</h2>
              <p>
                To become a global leader in HR and employee management
                solutions by leveraging the latest technologies and fostering
                transparency and efficiency in every organization.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Core Values */}
        <motion.section
          className="text-center mb-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
        >
          <h2 className="text-3xl font-bold text-blue-700 mb-10">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: (
                  <FaLightbulb className="text-yellow-500 w-10 h-10 mb-3" />
                ),
                title: "Innovation",
                desc: "Continuously evolving to make workforce management smarter.",
              },
              {
                icon: <FaHandshake className="text-green-500 w-10 h-10 mb-3" />,
                title: "Integrity",
                desc: "Building trust through reliability and secure data handling.",
              },
              {
                icon: <FaChartLine className="text-blue-500 w-10 h-10 mb-3" />,
                title: "Excellence",
                desc: "Delivering seamless performance and user-friendly designs.",
              },
              {
                icon: <FaHeart className="text-red-500 w-10 h-10 mb-3" />,
                title: "User Focus",
                desc: "Every feature is built with the user's ease in mind.",
              },
            ].map((value, i) => (
              <motion.div
                key={i}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex flex-col items-center"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
              >
                {value.icon}
                <h3 className="text-xl font-semibold text-blue-700 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-center">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Team */}
        <motion.section
          className="about-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="about-icon">
            <Users size={50} color="#007bff" />
          </div>
          <div className="about-text text-center">
            <h2>Our Team</h2>
            <p>
              We are a passionate team of developers, designers, and innovators
              who believe in building smart, scalable, and modern solutions that
              make employee management effortless.
            </p>
          </div>
        </motion.section>

        {/* Commitment */}
        <motion.section
          className="about-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="about-icon">
            <Heart size={50} color="#007bff" />
          </div>
          <div className="about-text text-center">
            <h2>Our Commitment</h2>
            <p>
              We are committed to delivering top-quality software that evolves
              with your organizational needs, ensuring data accuracy, security,
              and performance at every step.
            </p>
          </div>
        </motion.section>

        {/* Footer */}
        <motion.footer
          className="about-footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <p>© 2025 Employee Connect | Designed with ❤️ by EMS Team</p>
        </motion.footer>
      </div>
      <div>
        <Footer />
      </div>
    </>
  );
}
