package com.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.Entity.Employee;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    List<Employee> findByFirstname(String firstname);
    List<Employee> findByLastname(String lastname);
    List<Employee> findByDesignation(String designation);
    List<Employee> findByDepartment(String department);
//    List<Employee> findByFirstnameIgnoreCase(String firstname);
}