package com.bookmyvenue.controller;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api")
public class HealthController {
    @GetMapping("/health") public String health() { return "BookMyVenue API is running!"; }
}
