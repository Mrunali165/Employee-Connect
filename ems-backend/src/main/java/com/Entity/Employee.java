package com.Entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "employees")
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String firstname;
    private String lastname;
    private String email;
    private String contactno;
    private String gender;
    private String department;
    private String designation;
    private String exp;
    private String reportingauthority;
    private Double salary;
    private String dob;
    private String joiningdate;
    private String adharcardno;
    private String panno;
    private String img;
	public Employee() {
		super();
	}
	public Employee(Long id, String firstname, String lastname, String email, String contactno, String gender,
			String department, String designation, String reportingauthority, Double salary, String dob,
			String joiningdate, String adharcardno, String panno, String img) {
		super();
		this.id = id;
		this.firstname = firstname;
		this.lastname = lastname;
		this.email = email;
		this.contactno = contactno;
		this.gender = gender;
		this.department = department;
		this.designation = designation;
		this.reportingauthority = reportingauthority;
		this.salary = salary;
		this.dob = dob;
		this.joiningdate = joiningdate;
		this.adharcardno = adharcardno;
		this.panno = panno;
		this.img = img;
	}
	public String getExp() {
		return exp;
	}
	public void setExp(String exp) {
		this.exp = exp;
	}
	public Employee(String exp) {
		super();
		this.exp = exp;
	}
	public Long getId() {
		return id;
	}
	public void setId(Long id) {
		this.id = id;
	}
	public String getFirstname() {
		return firstname;
	}
	public void setFirstname(String firstname) {
		this.firstname = firstname;
	}
	public String getLastname() {
		return lastname;
	}
	public void setLastname(String lastname) {
		this.lastname = lastname;
	}
	public String getEmail() {
		return email;
	}
	public void setEmail(String email) {
		this.email = email;
	}
	public String getContactno() {
		return contactno;
	}
	public void setContactno(String contactno) {
		this.contactno = contactno;
	}
	public String getGender() {
		return gender;
	}
	public void setGender(String gender) {
		this.gender = gender;
	}
	public String getDepartment() {
		return department;
	}
	public void setDepartment(String department) {
		this.department = department;
	}
	public String getDesignation() {
		return designation;
	}
	public void setDesignation(String designation) {
		this.designation = designation;
	}
	public String getReportingauthority() {
		return reportingauthority;
	}
	public void setReportingauthority(String reportingauthority) {
		this.reportingauthority = reportingauthority;
	}
	public Double getSalary() {
		return salary;
	}
	public void setSalary(Double salary) {
		this.salary = salary;
	}
	public String getDob() {
		return dob;
	}
	public void setDob(String dob) {
		this.dob = dob;
	}
	public String getJoiningdate() {
		return joiningdate;
	}
	public void setJoiningdate(String joiningdate) {
		this.joiningdate = joiningdate;
	}
	public String getAdharcardno() {
		return adharcardno;
	}
	public void setAdharcardno(String adharcardno) {
		this.adharcardno = adharcardno;
	}
	public String getPanno() {
		return panno;
	}
	public void setPanno(String panno) {
		this.panno = panno;
	}
	public String getImg() {
		return img;
	}
	public void setImg(String img) {
		this.img = img;
	}
    
}
