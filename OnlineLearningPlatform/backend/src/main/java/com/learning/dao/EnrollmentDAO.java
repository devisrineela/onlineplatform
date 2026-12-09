package com.learning.dao;

import java.sql.Timestamp;
import java.util.List;
import com.learning.model.Enrollment;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

@Repository
public class EnrollmentDAO {
    private final JdbcTemplate jdbc;
    private final RowMapper<Enrollment> mapper = (rs, row) -> {
        Enrollment enrollment = new Enrollment();
        enrollment.setId(rs.getLong("id"));
        enrollment.setUserId(rs.getLong("user_id"));
        enrollment.setCourseId(rs.getLong("course_id"));
        Timestamp date = rs.getTimestamp("enrollment_date");
        if (date != null) enrollment.setEnrollmentDate(date.toLocalDateTime().toString());
        enrollment.setStatus(rs.getString("status"));
        enrollment.setCourseTitle(rs.getString("course_title"));
        return enrollment;
    };

    public EnrollmentDAO(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    public Enrollment create(long userId, long courseId) {
        KeyHolder keyHolder = new GeneratedKeyHolder();
        jdbc.update(connection -> {
            java.sql.PreparedStatement statement = connection.prepareStatement(
                    "INSERT INTO enrollments (user_id, course_id) VALUES (?, ?)",
                    java.sql.Statement.RETURN_GENERATED_KEYS);
            statement.setLong(1, userId);
            statement.setLong(2, courseId);
            return statement;
        }, keyHolder);
        return findById(keyHolder.getKey().longValue());
    }

    public Enrollment findById(long id) {
        return jdbc.queryForObject("SELECT e.id, e.user_id, e.course_id, e.enrollment_date, e.status, c.title AS course_title " +
                "FROM enrollments e JOIN courses c ON c.id = e.course_id WHERE e.id = ?", mapper, id);
    }

    public List<Enrollment> findByUserId(long userId) {
        return jdbc.query("SELECT e.id, e.user_id, e.course_id, e.enrollment_date, e.status, c.title AS course_title " +
                "FROM enrollments e JOIN courses c ON c.id = e.course_id WHERE e.user_id = ? ORDER BY e.enrollment_date DESC",
                mapper, userId);
    }
}
