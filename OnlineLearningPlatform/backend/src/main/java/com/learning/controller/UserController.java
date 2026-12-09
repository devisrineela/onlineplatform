package com.learning.controller;

import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Collections;
import com.learning.model.User;
import com.learning.service.ResourceNotFoundException;
import com.learning.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserService userService;
    public UserController(UserService userService) { this.userService = userService; }

    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(@RequestBody Map<String, String> body) {
        Map<String, String> request = body == null ? Collections.emptyMap() : body;
        User user = new User();
        user.setName(request.get("name"));
        user.setEmail(request.get("email"));
        User created = userService.register(user, request.get("password"));
        return ResponseEntity.status(HttpStatus.CREATED).body(publicUser(created));
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody Map<String, String> body) {
        Map<String, String> request = body == null ? Collections.emptyMap() : body;
        return userService.login(request.get("email"), request.get("password"))
                .map(user -> ResponseEntity.ok(publicUser(user)))
                .orElseGet(() -> ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(error("Email or password is incorrect.")));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getUser(@PathVariable long id) {
        User user = userService.getById(id).orElseThrow(() -> new ResourceNotFoundException("User not found."));
        return ResponseEntity.ok(publicUser(user));
    }

    private Map<String, Object> publicUser(User user) {
        Map<String, Object> response = new LinkedHashMap<>();
        response.put("id", user.getId());
        response.put("name", user.getName());
        response.put("email", user.getEmail());
        response.put("role", user.getRole());
        return response;
    }

    private Map<String, Object> error(String message) {
        Map<String, Object> response = new LinkedHashMap<>();
        response.put("error", message);
        return response;
    }
}
