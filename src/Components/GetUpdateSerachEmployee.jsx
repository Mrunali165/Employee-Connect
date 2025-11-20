import React, { useState, useEffect } from "react";
import axios from "axios";

export default function GetEmployee() {
  const [employees, setEmployees] = useState([]);
  const [searchResult, setSearchResult] = useState([]);
  const [searchdept, setSearchdept] = useState("");
  const [searchfname, setSearchfname] = useState("");
  const [searchlname, setSearchlname] = useState("");

  // Update Form States
  const [isshow, setIsShow] = useState(false);
  const [empid, setEmpId] = useState(null);
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [contactno, setContactno] = useState("");
  const [gender, setGender] = useState("");
  const [dob, setDob] = useState("");
  const [panno, setPanno] = useState("");
  const [adharcardno, setAdharCardno] = useState("");
  const [designation, setDesignation] = useState("");
  const [department, setDepartment] = useState("");
  const [reportingauthority, setReportingauthority] = useState("");
  const [joiningdate, setjoiningdate] = useState("");
  const [salary, setSalary] = useState("");
  const [exp, setExp] = useState("");
  const [img, setImg] = useState("");

  // Fetch all employees
  useEffect(() => {
    axios
      .get("http://localhost:8080/api/employee/all")
      .then((res) => {
        console.log(res.data);
        setEmployees(res.data);
      })
      .catch(() => alert("Error fetching employees"));
  }, []);

  // Handle image upload
  const handleimg = (event) => {
    const file = event.target.files[0];
    if (file) setImg(`./img/${file.name}`);
  };

  // Delete employee
  const deleteemp = (id) => {
    if (!id) {
      alert("Employee ID is missing!");
      return;
    }
    axios
      .delete(`http://localhost:8080/api/employee/delete/${id}`)
      .then(() => {
        alert("Employee record deleted successfully");
        setEmployees(employees.filter((emp) => emp.id !== id));
      })
      .catch(() => alert("Error in delete operation"));
  };

  // Open update form
  const [id, setId] = useState(null);
  const openUpdateForm = (emp) => {
    setIsShow(true);
    setId(emp.id);
    setEmpId(emp.empid);
    setFirstname(emp.firstname);
    setLastname(emp.lastname);
    setEmail(emp.email);
    setContactno(emp.contactno);
    setGender(emp.gender);
    setDob(emp.dob);
    setPanno(emp.panno);
    setAdharCardno(emp.adharcardno);
    setDesignation(emp.designation);
    setDepartment(emp.department);
    setReportingauthority(emp.reportingauthority);
    setjoiningdate(emp.joiningdate);
    setSalary(emp.salary);
    setExp(emp.exp);
    setImg(emp.img);
  };

  // Submit update
  const handleUpdateSubmit = (event) => {
    event.preventDefault();
    if (!id) {
      alert("Employee ID is undefined!");
      return;
    }

    const updatedEmp = {
      firstname,
      lastname,
      contactno,
      gender,
      img,
      email,
      designation,
      department,
      salary,
      exp,
      reportingauthority,
      dob,
      joiningdate,
      adharcardno,
      panno,
    };

    axios
      .put(`http://localhost:8080/api/employee/update/${id}`, updatedEmp)
      .then((res) => {
        alert("Employee record updated successfully");
        setIsShow(false);
        setEmployees(
          employees.map((emp) => (emp.id === id ? updatedEmp : emp))
        );
      })
      .catch(() => alert("Error in update operation"));
  };

  // Search Functions
  const searchbyfirstname = () => {
    axios
      .get(
        `http://localhost:8080/api/employee/findbyfirstname?firstname=${searchfname}`
      )
      .then((res) => setSearchResult(res.data))
      .catch(() => alert("Error searching by first name"));
  };

  const searchbylastname = () => {
    axios
      .get(
        `http://localhost:8080/api/employee/findbylastname?lname=${searchlname}`
      )
      .then((res) => setSearchResult(res.data))
      .catch(() => alert("Error searching by last name"));
  };
  // Search by department
  const searchbydepartments = () => {
    axios
      .get(
        `http://localhost:8080/api/employee/findbydepartment?department=${searchdept}`
      )
      .then((res) => setSearchResult(res.data))
      .catch(() => alert("Error in search by department"));
  };

  const searchbydepartment = () => {
    axios
      .get(
        `http://localhost:8080/api/employee/findbydepartment?department=${searchdept}`
      )
      .then((res) => setSearchResult(res.data))
      .catch(() => alert("Error searching by department"));
  };

  return (
    <div className="container">
      {/*Search Section */}
      <div className="row mb-3">
        <div className="col-3">
          <input
            type="text"
            placeholder="Enter firstname"
            onChange={(e) => setSearchfname(e.target.value)}
          />
          <button className="btn btn-danger" onClick={searchbyfirstname}>
            Search
          </button>
        </div>

        <div className="col-3">
          <input
            type="text"
            placeholder="Enter lastname"
            onChange={(e) => setSearchlname(e.target.value)}
          />
          <button className="btn btn-danger" onClick={searchbylastname}>
            Search
          </button>
        </div>

        <div className="col-3">
          <select
            onChange={(e) => setSearchdept(e.target.value)}
            className="form-select"
          >
            <option value="">Select Department</option>
            <option value="HR">HR</option>
            <option value="Development">Development</option>
            <option value="Testing">Testing</option>
            <option value="Web Designing">Web Designing</option>
          </select>
          <button className="btn btn-danger mt-1" onClick={searchbydepartment}>
            Search
          </button>
        </div>
        <div className="col-3">
          <input
            type="text"
            placeholder="Enter Department"
            onChange={(e) => setSearchdept(e.target.value)}
          />
          <button className="btn btn-danger" onClick={searchbydepartments}>
            Search
          </button>
        </div>
      </div>

      {/* Employee Cards */}
      <div className="row">
        {(searchResult.length > 0 ? searchResult : employees).map((emp) => (
          <div className="card col-3" key={emp.id} style={{ width: "18rem" }}>
            <img src={emp.img} className="card-img-top" alt="Profile" />
            <div className="card-body">
              <h5 className="card-title">
                {emp.firstname} {emp.lastname}
              </h5>
              <p className="card-text">
                <strong>Dept:</strong> {emp.department} <br />
                <strong>Desig:</strong> {emp.designation} <br />
                <strong>Contact:</strong> {emp.contactno} <br />
                <strong>Email:</strong> {emp.email}
              </p>
              <button
                className="btn btn-danger me-2"
                onClick={() => deleteemp(emp.id)}
              >
                Delete
              </button>
              <button
                className="btn btn-warning"
                onClick={() => openUpdateForm(emp)}
              >
                Update
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Update Form */}
      {isshow && (
        <form onSubmit={handleUpdateSubmit} className="mt-4">
          <h4>Update Employee</h4>
          <input
            type="text"
            value={firstname}
            onChange={(e) => setFirstname(e.target.value)}
            placeholder="First Name"
          />
          <input
            type="text"
            value={lastname}
            onChange={(e) => setLastname(e.target.value)}
            placeholder="Last Name"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />
          <input
            type="text"
            value={contactno}
            onChange={(e) => setContactno(e.target.value)}
            placeholder="Contact No"
          />
          <br />
          <button type="submit" className="btn btn-success mt-2">
            Update Employee
          </button>
        </form>
      )}
    </div>
  );
}
