package com.bookmyvenue.dto;
import lombok.Data;
import com.bookmyvenue.model.User;
@Data
public class RegisterRequest {
    private String username;
    private String password;
    private String email;
    private String phone;
    private User.UserRole role;
}
