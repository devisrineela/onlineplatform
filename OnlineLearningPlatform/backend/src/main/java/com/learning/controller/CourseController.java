package com.learning.controller;

import java.util.List;
import com.learning.model.Course;
import com.learning.service.CourseService;
import com.learning.service.ResourceNotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/courses")
public class CourseController {
    private final CourseService courseService;
    public CourseController(CourseService courseService) { this.courseService = courseService; }

    @GetMapping
    public List<Course> getCourses() { return courseService.getAll(); }

    @GetMapping("/{id}")
    public Course getCourse(@PathVariable long id) {
        return courseService.getById(id).orElseThrow(() -> new ResourceNotFoundException("Course not found."));
    }

    @PostMapping
    public ResponseEntity<Course> addCourse(@RequestBody Course course) {
        if (course == null) throw new IllegalArgumentException("Course details are required.");
        return ResponseEntity.status(HttpStatus.CREATED).body(courseService.create(course));
    }
}
