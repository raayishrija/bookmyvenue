package com.bookmyvenue.controller;
import com.bookmyvenue.dto.*;
import com.bookmyvenue.model.User;
import com.bookmyvenue.security.JwtUtil;
import com.bookmyvenue.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.*;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/auth")
public class AuthController {
    @Autowired private AuthenticationManager authManager;
    @Autowired private UserService userService;
    @Autowired private JwtUtil jwtUtil;
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest req) {
        try {
            User user = userService.registerUser(req.getUsername(), req.getPassword(), req.getEmail(), req.getPhone(), req.getRole());
            String token = jwtUtil.generateToken(user.getUsername());
            return ResponseEntity.ok(new AuthResponse(token, user.getUsername(), user.getRole(), user.getId()));
        } catch (Exception e) { return ResponseEntity.badRequest().body(e.getMessage()); }
    }
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest req) {
        try {
            authManager.authenticate(new UsernamePasswordAuthenticationToken(req.getUsername(), req.getPassword()));
            User user = userService.findByUsername(req.getUsername());
            String token = jwtUtil.generateToken(user.getUsername());
            return ResponseEntity.ok(new AuthResponse(token, user.getUsername(), user.getRole(), user.getId()));
        } catch (BadCredentialsException e) { return ResponseEntity.badRequest().body("Invalid credentials"); }
    }
}
