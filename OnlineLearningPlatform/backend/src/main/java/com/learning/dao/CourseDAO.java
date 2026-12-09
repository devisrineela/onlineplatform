package com.learning.dao;

import java.util.List;
import java.util.Optional;
import com.learning.model.Course;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

@Repository
public class CourseDAO {
    private final JdbcTemplate jdbc;
    private final RowMapper<Course> mapper = (rs, row) -> new Course(rs.getLong("id"), rs.getString("title"),
            rs.getString("description"), rs.getString("instructor"), rs.getString("duration"), rs.getString("category"));

    public CourseDAO(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    public List<Course> findAll() {
        return jdbc.query("SELECT id, title, description, instructor, duration, category FROM courses ORDER BY id", mapper);
    }

    public Optional<Course> findById(long id) {
        return jdbc.query("SELECT id, title, description, instructor, duration, category FROM courses WHERE id = ?",
                mapper, id).stream().findFirst();
    }

    public Course create(Course course) {
        KeyHolder keyHolder = new GeneratedKeyHolder();
        jdbc.update(connection -> {
            java.sql.PreparedStatement statement = connection.prepareStatement(
                    "INSERT INTO courses (title, description, instructor, duration, category) VALUES (?, ?, ?, ?, ?)",
                    java.sql.Statement.RETURN_GENERATED_KEYS);
            statement.setString(1, course.getTitle());
            statement.setString(2, course.getDescription());
            statement.setString(3, course.getInstructor());
            statement.setString(4, course.getDuration());
            statement.setString(5, course.getCategory());
            return statement;
        }, keyHolder);
        course.setId(keyHolder.getKey().longValue());
        return course;
    }
}
