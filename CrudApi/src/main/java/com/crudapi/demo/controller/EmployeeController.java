package com.crudapi.demo.controller;
import com.crudapi.demo.entity.Employee;
import com.crudapi.demo.service.EmployeeService;
import org.aspectj.lang.annotation.Pointcut;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("api/employees")
public class EmployeeController {
private final EmployeeService employeeService;

public EmployeeController(EmployeeService employeeService){
    this.employeeService=employeeService;
}
@PostMapping()
public Employee saveEmployee(@RequestBody Employee employee){
    return employeeService.saveEmployee(employee);
}
@GetMapping()
public List<Employee> getAllEmployees(Employee employee){
    return employeeService.getAllEmployees();
}
@GetMapping("/{id}")
public Employee getEmployeeById(@PathVariable Long id){
    return employeeService.getEmployeeById(id);
}
@PutMapping("/{id}")
public Employee updateEmployee(@PathVariable Long id, @RequestBody Employee employee){
    return employeeService.updateEmployee(id,employee);
}
@DeleteMapping("/{id}")
public void deleteEmployee(@PathVariable Long id){
  employeeService.deleteEmployee(id);
}
}
