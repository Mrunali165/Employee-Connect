import React from "react";
import Navbar from "./NavBar";
export default function AdminDashboard({ name }) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Welcome Admin {name}</h1>
      <p>Here you can manage employees, events, and users.</p>
      <Navbar />
    </div>
  );
}
