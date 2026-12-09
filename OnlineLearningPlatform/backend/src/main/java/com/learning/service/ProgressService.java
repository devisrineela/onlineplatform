package com.learning.service;

import java.util.List;
import com.learning.dao.CourseDAO;
import com.learning.dao.EnrollmentDAO;
import com.learning.dao.ProgressDAO;
import com.learning.dao.UserDAO;
import com.learning.model.Progress;
import org.springframework.stereotype.Service;

@Service
public class ProgressService {
    private final ProgressDAO progressDAO;
    private final UserDAO userDAO;
    private final CourseDAO courseDAO;
    private final EnrollmentDAO enrollmentDAO;
    public ProgressService(ProgressDAO progressDAO, UserDAO userDAO, CourseDAO courseDAO, EnrollmentDAO enrollmentDAO) {
        this.progressDAO = progressDAO; this.userDAO = userDAO; this.courseDAO = courseDAO; this.enrollmentDAO = enrollmentDAO;
    }
    public List<Progress> getByUserId(long userId) {
        if (userId <= 0) throw new IllegalArgumentException("User id must be positive.");
        if (!userDAO.findById(userId).isPresent()) throw new ResourceNotFoundException("User not found.");
        return progressDAO.findByUserId(userId);
    }
    public Progress save(Progress progress) {
        if (progress.getUserId() <= 0 || progress.getCourseId() <= 0) {
            throw new IllegalArgumentException("User and course ids must be positive.");
        }
        int percentage = progress.getCompletionPercentage();
        if (percentage < 0 || percentage > 100) throw new IllegalArgumentException("Progress must be between 0 and 100.");
        if (!userDAO.findById(progress.getUserId()).isPresent()) throw new ResourceNotFoundException("User not found.");
        if (!courseDAO.findById(progress.getCourseId()).isPresent()) throw new ResourceNotFoundException("Course not found.");
        boolean enrolled = enrollmentDAO.findByUserId(progress.getUserId()).stream()
                .anyMatch(enrollment -> enrollment.getCourseId() == progress.getCourseId());
        if (!enrolled) throw new IllegalArgumentException("Enroll in the course before saving progress.");
        progress.setCompleted(percentage == 100);
        return progressDAO.save(progress);
    }
}
