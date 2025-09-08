package com.example.taskmanager.controller;

import com.example.taskmanager.model.Task;
import com.example.taskmanager.service.TaskService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/tasks")
@CrossOrigin(origins = "http://localhost:3000")  //where the frontend is running
public class TaskController {


    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    //endpoint for getting the tasks list
    @GetMapping
    public List<Task> getTasks() {
        return taskService.getAllTasks();
    }

    //endpoint for creating a new task
    @PostMapping
    public Task addTask(@RequestBody Task task) {
        return taskService.createTask(task);
    }
}
