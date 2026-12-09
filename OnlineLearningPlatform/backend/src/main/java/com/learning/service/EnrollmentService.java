package com.learning.service;

import java.util.List;
import com.learning.dao.CourseDAO;
import com.learning.dao.EnrollmentDAO;
import com.learning.dao.UserDAO;
import com.learning.model.Enrollment;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.stereotype.Service;

@Service
public class EnrollmentService {
    private final EnrollmentDAO enrollmentDAO;
    private final UserDAO userDAO;
    private final CourseDAO courseDAO;
    public EnrollmentService(EnrollmentDAO enrollmentDAO, UserDAO userDAO, CourseDAO courseDAO) {
        this.enrollmentDAO = enrollmentDAO; this.userDAO = userDAO; this.courseDAO = courseDAO;
    }
    public Enrollment enroll(long userId, long courseId) {
        if (userId <= 0 || courseId <= 0) throw new IllegalArgumentException("User and course ids must be positive.");
        if (!userDAO.findById(userId).isPresent()) throw new ResourceNotFoundException("User not found.");
        if (!courseDAO.findById(courseId).isPresent()) throw new ResourceNotFoundException("Course not found.");
        try {
            return enrollmentDAO.create(userId, courseId);
        } catch (DuplicateKeyException exception) {
            throw new DuplicateResourceException("You are already enrolled in this course.");
        }
    }
    public List<Enrollment> getByUserId(long userId) {
        if (userId <= 0) throw new IllegalArgumentException("User id must be positive.");
        if (!userDAO.findById(userId).isPresent()) throw new ResourceNotFoundException("User not found.");
        return enrollmentDAO.findByUserId(userId);
    }
}
