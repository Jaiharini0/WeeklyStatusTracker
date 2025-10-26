package com.cts.tracker.controller;

import com.cts.tracker.model.Task;
import com.cts.tracker.service.TaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "http://localhost:5173")
public class TaskController {

    @Autowired
    private TaskService service;

    @GetMapping("/{empId}/{week}")
    public List<Task> getTasks(@PathVariable String empId, @PathVariable String week) {
        return service.getTasks(empId, week);
    }

    @PostMapping
    public Task addTask(@RequestBody Task task) {
        return service.addTask(task);
    }

    @PutMapping("/{id}")
    public Task updateTask(@PathVariable Long id, @RequestBody Task updated) {
        return service.updateTask(id, updated);
    }
}
