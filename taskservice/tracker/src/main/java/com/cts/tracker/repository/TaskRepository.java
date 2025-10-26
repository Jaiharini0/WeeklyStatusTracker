package com.cts.tracker.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cts.tracker.model.Task;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByEmpIdAndWeek(String empId, String week);
}

