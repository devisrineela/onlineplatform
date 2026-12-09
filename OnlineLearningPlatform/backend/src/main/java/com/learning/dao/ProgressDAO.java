package com.learning.dao;

import java.util.List;
import com.learning.model.Progress;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

@Repository
public class ProgressDAO {
    private final JdbcTemplate jdbc;
    private final RowMapper<Progress> mapper = (rs, row) -> {
        Progress progress = new Progress();
        progress.setId(rs.getLong("id"));
        progress.setUserId(rs.getLong("user_id"));
        progress.setCourseId(rs.getLong("course_id"));
        progress.setCompletionPercentage(rs.getInt("completion_percentage"));
        progress.setCompleted(rs.getBoolean("completed"));
        progress.setCourseTitle(rs.getString("course_title"));
        return progress;
    };

    public ProgressDAO(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    public List<Progress> findByUserId(long userId) {
        return jdbc.query("SELECT p.id, p.user_id, p.course_id, p.completion_percentage, p.completed, c.title AS course_title " +
                "FROM progress p JOIN courses c ON c.id = p.course_id WHERE p.user_id = ? ORDER BY c.title",
                mapper, userId);
    }

    public Progress save(Progress progress) {
        jdbc.update("INSERT INTO progress (user_id, course_id, completion_percentage, completed) VALUES (?, ?, ?, ?) " +
                        "ON DUPLICATE KEY UPDATE completion_percentage = VALUES(completion_percentage), completed = VALUES(completed)",
                progress.getUserId(), progress.getCourseId(), progress.getCompletionPercentage(), progress.isCompleted());
        return jdbc.queryForObject("SELECT p.id, p.user_id, p.course_id, p.completion_percentage, p.completed, c.title AS course_title " +
                "FROM progress p JOIN courses c ON c.id = p.course_id WHERE p.user_id = ? AND p.course_id = ?",
                mapper, progress.getUserId(), progress.getCourseId());
    }
}
