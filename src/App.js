import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./Components/Login";
import Signup from "./Components/SignUp";
import Home from "./Components/Home";
import AddEmployee from "./Components/AddEmployee";
import GetUpdateSerachEmployee from "./Components/GetUpdateSerachEmployee";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import About from "./Components/About";
import ContactUs from "./Components/ContactUs";
import Services from "./Components/Services";
import DashboardRoute from "./Components/DashboardRoute";
import AdminDashboard from "./Components/AdminDashboard";
import ProtectedRoute from "./Components/ProtectedRoute";
function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route
            path="/admin-dashboard"
            element={
              <ProtectedRoute roleRequired="ADMIN">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="*" element={<Login />} />
          <Route path="/dashboard" element={<DashboardRoute />} />
          <Route
            path="/home"
            element={
              <ProtectedRoute roleRequired="USER">
                <Home />
              </ProtectedRoute>
            }
          />
          <Route path="/addemp" element={<AddEmployee />} />
          <Route path="/getemployee" element={<GetUpdateSerachEmployee />} />
          <Route path="/aboutus" element={<About />} />
          <Route path="/contactus" element={<ContactUs />} />
          <Route path="/services" element={<Services />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
