import React, { useState } from "react";
import axios from "axios";
import "./AddEmployee.css";

export default function AddEmployee() {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [gender, setGender] = useState("");
  const [email, setEmail] = useState("");
  const [contactno, setContactno] = useState("");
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

  let handleimg = (event) => {
    let file = event.target.files[0];
    console.log(file);

    let filepath = `./img/${file.name}`;
    setImg(filepath);
    console.log("file path is" + img);
  };

  const addemp = async (event) => {
    event.preventDefault();

    const newemp = {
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

    try {
      const response = await axios.post(
        "http://localhost:8080/api/employee/add",
        newemp
      );
      console.log("addemp resp:", response.data);
      //if (response.data === "employee record added successfully") {
      if (response.status === 200) {
        alert("Employee record added successfully!");
        // reset form
        setFirstname("");
        setLastname("");
        setGender("");
        setEmail("");
        setContactno("");
        setDob("");
        setPanno("");
        setAdharCardno("");
        setDesignation("");
        setDepartment("");
        setReportingauthority("");
        setjoiningdate("");
        setSalary("");
        setExp("");
        setImg("");
      } else {
        alert("Unexpected response: " + response.data);
      }
    } catch (error) {
      console.error("Error adding employee:", error);
      alert(" Error adding employee!");
    }
  };

  return (
    <div className="add-employee-container">
      <h2 className="title">Add Employee Details</h2>
      <form onSubmit={addemp} className="employee-form">
        <h4 className="section-title">Personal Information</h4>
        <div className="form-group">
          <label>First Name:</label>
          <input
            type="text"
            value={firstname}
            onChange={(e) => setFirstname(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Last Name:</label>
          <input
            type="text"
            value={lastname}
            onChange={(e) => setLastname(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Contact No:</label>
          <input
            type="tel"
            value={contactno}
            onChange={(e) => setContactno(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Gender:</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="gender"
                value="Female"
                checked={gender === "Female"}
                onChange={(e) => setGender(e.target.value)}
              />
              Female
            </label>
            <label>
              <input
                type="radio"
                name="gender"
                value="Male"
                checked={gender === "Male"}
                onChange={(e) => setGender(e.target.value)}
              />
              Male
            </label>
          </div>
        </div>

        <div className="form-group">
          <label>Date of Birth:</label>
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>PAN No:</label>
          <input
            type="text"
            value={panno}
            onChange={(e) => setPanno(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Aadhar Card No:</label>
          <input
            type="text"
            value={adharcardno}
            onChange={(e) => setAdharCardno(e.target.value)}
          />
        </div>

        <h4 className="section-title">Official Information</h4>
        <div className="form-group">
          <label>Department:</label>
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          >
            <option value="">Select</option>
            <option value="HR">HR</option>
            <option value="Development">Development</option>
            <option value="Testing">Testing</option>
            <option value="Web Designing">Web Designing</option>
          </select>
        </div>

        <div className="form-group">
          <label>Designation:</label>
          <select
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
          >
            <option value="">Select</option>
            <option value="HR">HR</option>
            <option value="Jr. Developer">Jr. Developer</option>
            <option value="Sr. Developer">Sr. Developer</option>
            <option value="Tester">Tester</option>
            <option value="Web Designer">Web Designer</option>
          </select>
        </div>

        <div className="form-group">
          <label>Reporting Authority:</label>
          <input
            type="text"
            value={reportingauthority}
            onChange={(e) => setReportingauthority(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Joining Date:</label>
          <input
            type="date"
            value={joiningdate}
            onChange={(e) => setjoiningdate(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Experience (Years):</label>
          <input
            type="number"
            value={exp}
            onChange={(e) => setExp(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Salary:</label>
          <input
            type="number"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Profile Photo:</label>
          <input type="file" accept="image/*" onChange={handleimg}></input>
        </div>

        <button type="submit" className="submit-btn">
          Add Employee
        </button>
      </form>
    </div>
  );
}
