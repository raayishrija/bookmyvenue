package com.bookmyvenue.dto;
import lombok.AllArgsConstructor;
import lombok.Data;
import com.bookmyvenue.model.User;
@Data @AllArgsConstructor
public class AuthResponse {
    private String token;
    private String username;
    private User.UserRole role;
    private Long userId;
}
