package com.bookmyvenue.controller;
import com.bookmyvenue.model.Hall;
import com.bookmyvenue.model.User;
import com.bookmyvenue.service.HallService;
import com.bookmyvenue.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/halls")
public class HallController {
    @Autowired private HallService hallService;
    @Autowired private UserService userService;
    @GetMapping public ResponseEntity<List<Hall>> getAllHalls(@RequestParam(required=false) String city) {
        if (city != null && !city.isEmpty()) return ResponseEntity.ok(hallService.getHallsByCity(city));
        return ResponseEntity.ok(hallService.getAllHalls());
    }
    @GetMapping("/{id}") public ResponseEntity<Hall> getHall(@PathVariable Long id) { return ResponseEntity.ok(hallService.getHallById(id)); }
    @PostMapping public ResponseEntity<Hall> createHall(@RequestBody Hall hall, @AuthenticationPrincipal UserDetails ud) {
        User owner = userService.findByUsername(ud.getUsername());
        hall.setOwner(owner); return ResponseEntity.ok(hallService.saveHall(hall));
    }
    @PutMapping("/{id}") public ResponseEntity<Hall> updateHall(@PathVariable Long id, @RequestBody Hall hall, @AuthenticationPrincipal UserDetails ud) {
        User owner = userService.findByUsername(ud.getUsername());
        return ResponseEntity.ok(hallService.updateHall(id, hall, owner));
    }
    @DeleteMapping("/{id}") public ResponseEntity<?> deleteHall(@PathVariable Long id, @AuthenticationPrincipal UserDetails ud) {
        User owner = userService.findByUsername(ud.getUsername());
        hallService.deleteHall(id, owner); return ResponseEntity.ok("Hall deleted");
    }
    @GetMapping("/my") public ResponseEntity<List<Hall>> getMyHalls(@AuthenticationPrincipal UserDetails ud) {
        User owner = userService.findByUsername(ud.getUsername());
        return ResponseEntity.ok(hallService.getHallsByOwner(owner));
    }
}
