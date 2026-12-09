package com.learning.service;

import java.security.GeneralSecurityException;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.Base64;
import java.util.Optional;
import java.util.regex.Pattern;
import javax.crypto.SecretKeyFactory;
import javax.crypto.spec.PBEKeySpec;
import com.learning.dao.UserDAO;
import com.learning.model.User;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    private static final int ITERATIONS = 120000;
    private static final int KEY_LENGTH = 256;
    private static final Pattern EMAIL = Pattern.compile("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");
    private final UserDAO userDAO;
    private final SecureRandom secureRandom = new SecureRandom();

    public UserService(UserDAO userDAO) { this.userDAO = userDAO; }

    public User register(User user, String password) {
        requireText(user.getName(), "Name is required.");
        requireText(user.getEmail(), "Email is required.");
        requireText(password, "Password is required.");
        user.setName(user.getName().trim());
        user.setEmail(user.getEmail().trim().toLowerCase());
        if (user.getName().length() > 120 || user.getEmail().length() > 254 || !EMAIL.matcher(user.getEmail()).matches()) {
            throw new IllegalArgumentException("Enter a valid name and email address.");
        }
        if (password.length() < 8 || password.length() > 128) {
            throw new IllegalArgumentException("Password must contain 8 to 128 characters.");
        }
        try {
            return userDAO.create(user, hashPassword(password));
        } catch (DuplicateKeyException exception) {
            throw new DuplicateResourceException("An account with this email already exists.");
        }
    }

    public Optional<User> login(String email, String password) {
        if (email == null || email.trim().isEmpty() || password == null || password.isEmpty()) {
            throw new IllegalArgumentException("Email and password are required.");
        }
        Optional<User> user = userDAO.findByEmail(email.trim().toLowerCase());
        if (!user.isPresent() || !verifyPassword(password, user.get().getPasswordHash())) {
            return Optional.empty();
        }
        return user;
    }

    public Optional<User> getById(long id) {
        if (id <= 0) throw new IllegalArgumentException("User id must be positive.");
        return userDAO.findById(id);
    }

    private String hashPassword(String password) {
        byte[] salt = new byte[16];
        secureRandom.nextBytes(salt);
        byte[] hash = derive(password, salt);
        return ITERATIONS + ":" + Base64.getEncoder().encodeToString(salt) + ":" + Base64.getEncoder().encodeToString(hash);
    }

    private boolean verifyPassword(String password, String encoded) {
        try {
            String[] parts = encoded.split(":", 3);
            if (parts.length != 3) return false;
            int iterations = Integer.parseInt(parts[0]);
            byte[] salt = Base64.getDecoder().decode(parts[1]);
            byte[] expected = Base64.getDecoder().decode(parts[2]);
            return MessageDigest.isEqual(expected, derive(password, salt, iterations));
        } catch (IllegalArgumentException exception) {
            return false;
        }
    }

    private byte[] derive(String password, byte[] salt) {
        return derive(password, salt, ITERATIONS);
    }

    private byte[] derive(String password, byte[] salt, int iterations) {
        PBEKeySpec spec = new PBEKeySpec(password.toCharArray(), salt, iterations, KEY_LENGTH);
        try {
            return SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256").generateSecret(spec).getEncoded();
        } catch (GeneralSecurityException exception) {
            throw new IllegalStateException("Password hashing is unavailable.", exception);
        } finally {
            spec.clearPassword();
        }
    }

    private void requireText(String value, String message) {
        if (value == null || value.trim().isEmpty()) throw new IllegalArgumentException(message);
    }
}
