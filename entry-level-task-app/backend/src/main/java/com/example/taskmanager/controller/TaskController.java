package com.example.taskmanager.controller;

import com.example.taskmanager.model.Task;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/tasks")
@CrossOrigin(origins = "http://localhost:3000")  //where the frontend is running
public class TaskController {

    private final List<Task> tasks = new ArrayList<>();
    private final AtomicLong counter = new AtomicLong();



    //endpoint for getting the tasks list
    @GetMapping
    public List<Task> getTasks() {
        return tasks;
    }

    //endpoint for creating a new task
    @PostMapping
    public Task addTask(@RequestBody Task task) {
        task.setId(counter.incrementAndGet());
        tasks.add(task);
        return task;
    }
}
