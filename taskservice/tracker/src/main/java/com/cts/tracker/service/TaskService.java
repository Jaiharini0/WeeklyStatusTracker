package com.cts.tracker.service;

import com.cts.tracker.model.Task;
import com.cts.tracker.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskService {

    @Autowired
    private TaskRepository repository;

    // Get tasks by empId and week
    public List<Task> getTasks(String empId, String week) {
        return repository.findByEmpIdAndWeek(empId, week);
    }

    // Add new task
    public Task addTask(Task task) {
        return repository.save(task);
    }

    // Update task
    public Task updateTask(Long id, Task updated) {
        Task task = repository.findById(id).orElse(null);
        if (task != null) {
            task.setStatus(updated.getStatus());
            task.setDetails(updated.getDetails());
            task.setRemarks(updated.getRemarks());
            task.setImpediments(updated.getImpediments());
            task.setStartDate(updated.getStartDate());
            task.setEndDate(updated.getEndDate());
            return repository.save(task);
        }
        return null;
    }
}

