package com.example.taskmanager.service;

import com.example.taskmanager.model.Task;
import com.example.taskmanager.repository.TaskRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskService {
    //use TaskRepository to access the database
    private final TaskRepository taskRepository;

    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    //fetch all tasks
    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    //create a new task
    public Task createTask(Task task) {
        return taskRepository.save(task);
    }
}


