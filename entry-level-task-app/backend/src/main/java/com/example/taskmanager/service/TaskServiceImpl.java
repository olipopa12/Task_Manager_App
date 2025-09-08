package com.example.taskmanager.service;

import com.example.taskmanager.model.Task;
import com.example.taskmanager.repository.TaskRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskServiceImpl implements TaskService {

    private final TaskRepository taskRepository;

    public TaskServiceImpl(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    //fetch all tasks
    @Override
    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    //create a new task
    @Override
    public Task createTask(Task task) {
        return taskRepository.save(task);
    }
}


