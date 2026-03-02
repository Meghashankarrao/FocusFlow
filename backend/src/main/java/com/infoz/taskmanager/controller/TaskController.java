package com.infoz.taskmanager.controller;

import com.infoz.taskmanager.model.Task;
import com.infoz.taskmanager.service.AiService;
import com.infoz.taskmanager.service.TaskService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
@CrossOrigin(origins = "*") // For development
public class TaskController {
    private final TaskService taskService;
    private final AiService aiService;

    @GetMapping("/user/{userId}")
    public List<Task> getTasks(@PathVariable String userId) {
        return taskService.getAllTasksByUserId(userId);
    }

    @PostMapping
    public Task createTask(@RequestBody Task task) {
        return taskService.createTask(task);
    }

    @PutMapping("/{id}")
    public Task updateTask(@PathVariable String id, @RequestBody Task task) {
        return taskService.updateTask(id, task);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTask(@PathVariable String id) {
        taskService.deleteTask(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/generate-subtasks")
    public List<String> generateSubTasks(@RequestBody com.infoz.taskmanager.dto.AiRequest request) {
        return aiService.generateSubTasks(request.getDescription());
    }
}
