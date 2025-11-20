package com.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.Entity.User;
import com.Repository.UserRepository;
import com.Service.UserService;

import java.util.HashMap;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/auth")
public class AuthController {

	@Autowired
	private UserService userService;
	@Autowired
	private UserRepository repo;

	@PostMapping("/signup")
	public ResponseEntity<?> signup(@RequestBody User user) {
		 // Check if email already exists
        User existingUser = repo.findByEmail(user.getEmail());
        if (existingUser != null) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("User with this email already exists!");
        }
		if(user.getEmail().equalsIgnoreCase("admin@gmail.com")) {
			user.setRole("ADMIN");
		} else {
			user.setRole("USER");
		}
		repo.save(user);
		return ResponseEntity.ok("User registered successfully");
	}

	@PostMapping("/login")
	public ResponseEntity<?> login(@RequestBody User user) {
		User existingUser = repo.findByEmail(user.getEmail());
		if (existingUser != null && existingUser.getPassword().equals(user.getPassword())) {
			Map<String, Object> response = new HashMap<>();
			response.put("message", "Login successful");
			response.put("fullname", existingUser.getFullName());
			response.put("role", existingUser.getRole());
			return ResponseEntity.ok(response);
		} else {
			return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
		}
	}
}
