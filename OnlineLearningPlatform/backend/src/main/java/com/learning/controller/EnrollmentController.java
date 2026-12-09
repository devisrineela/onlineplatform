package com.learning.controller;

import java.util.List;
import com.learning.model.Enrollment;
import com.learning.service.EnrollmentService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/enrollments")
public class EnrollmentController {
    private final EnrollmentService enrollmentService;
    public EnrollmentController(EnrollmentService enrollmentService) { this.enrollmentService = enrollmentService; }

    @PostMapping
    public ResponseEntity<Enrollment> enroll(@RequestBody Enrollment enrollment) {
        if (enrollment == null) throw new IllegalArgumentException("Enrollment details are required.");
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(enrollmentService.enroll(enrollment.getUserId(), enrollment.getCourseId()));
    }

    @GetMapping("/user/{userId}")
    public List<Enrollment> getByUser(@PathVariable long userId) {
        return enrollmentService.getByUserId(userId);
    }
}
