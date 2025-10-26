package com.cts.tracker.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.cts.tracker.model.Employee;
import com.cts.tracker.repository.EmployeeRepository;

@Service
public class EmployeeService {

    @Autowired
    private EmployeeRepository repository;

    // Get all employees
    public List<Employee> getAllEmployees() {
        return repository.findAll();
    }

    // Get employee by empId
    public Employee getEmployeeByEmpId(String empId) {
        Optional<Employee> emp = repository.findByEmpId(empId);
        return emp.orElse(null);
    }

    // Add new employee
    public Employee addEmployee(Employee emp) {
        return repository.save(emp);
    }

    // Update employee
    public Employee updateEmployee(String empId, Employee updated) {
        Employee emp = repository.findByEmpId(empId).orElse(null);
        if (emp != null) {
            emp.setName(updated.getName());
            emp.setEmail(updated.getEmail());
            emp.setDesignation(updated.getDesignation());
            emp.setDepartment(updated.getDepartment());
            emp.setSkills(updated.getSkills());
            return repository.save(emp);
        }
        return null;
    }
}

