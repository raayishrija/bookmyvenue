package com.bookmyvenue.service;
import com.bookmyvenue.model.User;
import com.bookmyvenue.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.ArrayList;
@Service
public class UserService implements UserDetailsService {
    @Autowired private UserRepository userRepository;
    @Autowired private PasswordEncoder passwordEncoder;
    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        User user = userRepository.findByUsername(username).orElseThrow(() -> new UsernameNotFoundException("User not found"));
        return new org.springframework.security.core.userdetails.User(user.getUsername(), user.getPassword(), new ArrayList<>());
    }
    public User registerUser(String username, String password, String email, String phone, User.UserRole role) {
        if (userRepository.existsByUsername(username)) throw new RuntimeException("Username already exists");
        if (userRepository.existsByEmail(email)) throw new RuntimeException("Email already exists");
        User user = new User();
        user.setUsername(username); user.setPassword(passwordEncoder.encode(password));
        user.setEmail(email); user.setPhone(phone); user.setRole(role);
        return userRepository.save(user);
    }
    public User findByUsername(String username) {
        return userRepository.findByUsername(username).orElseThrow(() -> new UsernameNotFoundException("User not found"));
    }
}
