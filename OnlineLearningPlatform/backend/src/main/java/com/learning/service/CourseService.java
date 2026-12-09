package com.learning.service;

import java.util.List;
import java.util.Optional;
import com.learning.dao.CourseDAO;
import com.learning.model.Course;
import org.springframework.stereotype.Service;

@Service
public class CourseService {
    private final CourseDAO courseDAO;
    public CourseService(CourseDAO courseDAO) { this.courseDAO = courseDAO; }

    public List<Course> getAll() { return courseDAO.findAll(); }
    public Optional<Course> getById(long id) {
        if (id <= 0) throw new IllegalArgumentException("Course id must be positive.");
        return courseDAO.findById(id);
    }
    public Course create(Course course) {
        require(course.getTitle(), "Title");
        require(course.getDescription(), "Description");
        require(course.getInstructor(), "Instructor");
        require(course.getDuration(), "Duration");
        require(course.getCategory(), "Category");
        course.setTitle(course.getTitle().trim());
        course.setDescription(course.getDescription().trim());
        course.setInstructor(course.getInstructor().trim());
        course.setDuration(course.getDuration().trim());
        course.setCategory(course.getCategory().trim());
        if (course.getTitle().length() > 180 || course.getInstructor().length() > 120
                || course.getDuration().length() > 80 || course.getCategory().length() > 80) {
            throw new IllegalArgumentException("One or more course fields exceed the allowed length.");
        }
        return courseDAO.create(course);
    }
    private void require(String value, String field) {
        if (value == null || value.trim().isEmpty()) throw new IllegalArgumentException(field + " is required.");
    }
}
