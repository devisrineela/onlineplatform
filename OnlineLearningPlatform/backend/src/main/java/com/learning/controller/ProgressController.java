package com.learning.controller;

import java.util.List;
import com.learning.model.Progress;
import com.learning.service.ProgressService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/progress")
public class ProgressController {
    private final ProgressService progressService;
    public ProgressController(ProgressService progressService) { this.progressService = progressService; }

    @GetMapping("/{userId}")
    public List<Progress> getByUser(@PathVariable long userId) {
        return progressService.getByUserId(userId);
    }

    @PostMapping
    public ResponseEntity<Progress> save(@RequestBody Progress progress) {
        if (progress == null) throw new IllegalArgumentException("Progress details are required.");
        return ResponseEntity.status(HttpStatus.OK).body(progressService.save(progress));
    }
}
