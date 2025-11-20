import React from "react";
import Navbar from "./NavBar";

export default function UserDashboard({ fullname }) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Welcome, {fullname}</h1>
      <Navbar />
      
    </div>
  );
}
