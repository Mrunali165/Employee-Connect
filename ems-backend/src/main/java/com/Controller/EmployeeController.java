package com.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.Entity.Employee;
import com.Service.EmployeeService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/employee")
@CrossOrigin(origins = "http://localhost:3000")
public class EmployeeController {

    @Autowired
    private EmployeeService service;

    // Add Employee
    @PostMapping("/add")
    public ResponseEntity<?> addEmployee(@RequestBody Employee emp) {
        try {
            Employee e = service.addEmployee(emp);
            return ResponseEntity.ok(e);
        } catch (Exception ex) {
            return ResponseEntity.internalServerError()
                    .body(Map.of("error", "Failed to add employee", "details", ex.getMessage()));
        }
    }

    //Get all Employees
    @GetMapping("/all")
    public ResponseEntity<List<Employee>> getAll() {
        return ResponseEntity.ok(service.getAllEmployees());
    }

    //Update Employee by ID
    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateEmployee(@PathVariable Long id, @RequestBody Employee emp) {
        Employee updated = service.updateEmployee(id, emp);
        if (updated == null) {
            return ResponseEntity.status(404).body(Map.of("message", "Employee not found"));
        }
        return ResponseEntity.ok(updated);
    }

    //Delete Employee by ID
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteEmployee(@PathVariable Long id) {
        try {
            String msg = service.deleteEmployee(id);
            return ResponseEntity.ok(Map.of("message", msg));
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body(Map.of("error", "Failed to delete employee", "details", e.getMessage()));
        }
    }

    //Search by First Name (case-insensitive)
    @GetMapping("/findbyfirstname")
    public ResponseEntity<List<Employee>> findByFirstname(@RequestParam("firstname") String firstname) {
        return ResponseEntity.ok(service.findbyfirstname(firstname));
    }

    //Search by Last Name
    @GetMapping("/findbylastname")
    public ResponseEntity<List<Employee>> findByLastname(@RequestParam("lname") String lastname) {
        return ResponseEntity.ok(service.findbylastname(lastname));
    }

    //Search by Department
    @GetMapping("/findbydepartment")
    public ResponseEntity<List<Employee>> findByDepartment(@RequestParam String department) {
        return ResponseEntity.ok(service.findbydepartment(department));
    }

    //Search by Designation
    @GetMapping("/findbydesignation")
    public ResponseEntity<List<Employee>> findByDesignation(@RequestParam String designation) {
        return ResponseEntity.ok(service.findbyDesignation(designation));
    }
}
