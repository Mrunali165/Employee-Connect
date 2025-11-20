package com.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.Entity.Employee;
import com.Repository.EmployeeRepository;

import java.util.List;

@Service
public class EmployeeService {
    @Autowired
    private EmployeeRepository repo;

    public Employee addEmployee(Employee e) {
        return repo.save(e);
    }

    public List<Employee> getAllEmployees() {
        return repo.findAll();
    }

    public Employee updateEmployee(Long id, Employee newemp) {
        Employee emp = repo.findById(id).orElse(null);
        if (emp == null) return null;

        emp.setFirstname(newemp.getFirstname());
        emp.setLastname(newemp.getLastname());
        emp.setEmail(newemp.getEmail());
        emp.setContactno(newemp.getContactno());
        emp.setGender(newemp.getGender());
        emp.setDepartment(newemp.getDepartment());
        emp.setDesignation(newemp.getDesignation());
        emp.setExp(newemp.getExp());
        emp.setReportingauthority(newemp.getReportingauthority());
        emp.setSalary(newemp.getSalary());
        emp.setDob(newemp.getDob());
        emp.setJoiningdate(newemp.getJoiningdate());
        emp.setAdharcardno(newemp.getAdharcardno());
        emp.setPanno(newemp.getPanno());
        emp.setImg(newemp.getImg());
        return repo.save(emp);
    }

    public String deleteEmployee(Long id) {
        Employee emp = repo.findById(id).orElse(null);
        if (emp == null) return "Employee not found";
        repo.delete(emp);
        return "Employee deleted successfully";
    }

    // exact-case search (kept for compatibility)
    public List<Employee> findbyfirstname(String firstname) {
        return repo.findByFirstname(firstname);
    }

//    // new case-insensitive search
//    public List<Employee> findByFirstnameIgnoreCase(String firstname) {
//        return repo.findByFirstnameIgnoreCase(firstname);
//    }

    public List<Employee> findbylastname(String lastname) {
        return repo.findByLastname(lastname);
    }

    public List<Employee> findbyDesignation(String designation) {
        return repo.findByDesignation(designation);
    }

    public List<Employee> findbydepartment(String department) {
        return repo.findByDepartment(department);
    }
}