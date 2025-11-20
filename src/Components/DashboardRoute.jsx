import React from "react";
import { Navigate } from "react-router-dom";
import AdminDashboard from "./AdminDashboard";
import UserDashboard from "./UserDashboard";

export default function DashboardRoute() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <Navigate to="/login" />;
  }

  return user.role === "ADMIN" ? (
    <AdminDashboard name={user.firstname} />
  ) : (
    <UserDashboard name={user.firstname} />
  );
}
