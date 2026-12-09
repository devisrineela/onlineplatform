package com.learning.dao;

import java.util.List;
import java.util.Optional;
import com.learning.model.User;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

@Repository
public class UserDAO {
    private final JdbcTemplate jdbc;
    private final RowMapper<User> userMapper = (rs, row) -> {
        User user = new User(rs.getLong("id"), rs.getString("name"), rs.getString("email"), rs.getString("role"));
        user.setPasswordHash(rs.getString("password"));
        return user;
    };

    public UserDAO(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    public User create(User user, String passwordHash) {
        KeyHolder keyHolder = new GeneratedKeyHolder();
        jdbc.update(connection -> {
            java.sql.PreparedStatement statement = connection.prepareStatement(
                    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
                    java.sql.Statement.RETURN_GENERATED_KEYS);
            statement.setString(1, user.getName());
            statement.setString(2, user.getEmail());
            statement.setString(3, passwordHash);
            statement.setString(4, "STUDENT");
            return statement;
        }, keyHolder);
        user.setId(keyHolder.getKey().longValue());
        user.setRole("STUDENT");
        return user;
    }

    public Optional<User> findByEmail(String email) {
        List<User> users = jdbc.query("SELECT id, name, email, password, role FROM users WHERE email = ?",
                userMapper, email);
        return users.stream().findFirst();
    }

    public Optional<User> findById(long id) {
        List<User> users = jdbc.query("SELECT id, name, email, password, role FROM users WHERE id = ?",
                userMapper, id);
        return users.stream().findFirst();
    }
}
