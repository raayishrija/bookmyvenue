package com.bookmyvenue.controller;
import com.bookmyvenue.dto.BookingRequest;
import com.bookmyvenue.model.Booking;
import com.bookmyvenue.model.User;
import com.bookmyvenue.service.BookingService;
import com.bookmyvenue.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
@RestController @RequestMapping("/api/bookings")
public class BookingController {
    @Autowired private BookingService bookingService;
    @Autowired private UserService userService;
    @PostMapping public ResponseEntity<?> createBooking(@RequestBody BookingRequest req, @AuthenticationPrincipal UserDetails ud) {
        try {
            User user = userService.findByUsername(ud.getUsername());
            Booking booking = bookingService.createBooking(req.getHallId(), req.getBookingDate(), req.getTimeSlot(), req.getEventType(), req.getNotes(), user);
            return ResponseEntity.ok(booking);
        } catch (Exception e) { return ResponseEntity.badRequest().body(e.getMessage()); }
    }
    @GetMapping("/my") public ResponseEntity<List<Booking>> getMyBookings(@AuthenticationPrincipal UserDetails ud) {
        User user = userService.findByUsername(ud.getUsername());
        return ResponseEntity.ok(bookingService.getUserBookings(user));
    }
    @GetMapping("/hall/{hallId}") public ResponseEntity<List<Booking>> getHallBookings(@PathVariable Long hallId, @AuthenticationPrincipal UserDetails ud) {
        User owner = userService.findByUsername(ud.getUsername());
        return ResponseEntity.ok(bookingService.getHallBookings(hallId, owner));
    }
    @GetMapping("/availability") public ResponseEntity<?> checkAvailability(@RequestParam Long hallId, @RequestParam String date) {
        List<Booking> bookings = bookingService.getBookingsByDate(hallId, LocalDate.parse(date));
        return ResponseEntity.ok(bookings);
    }
    @PutMapping("/{id}/status") public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestParam Booking.BookingStatus status, @AuthenticationPrincipal UserDetails ud) {
        User owner = userService.findByUsername(ud.getUsername());
        return ResponseEntity.ok(bookingService.updateStatus(id, status, owner));
    }
    @PutMapping("/{id}/cancel") public ResponseEntity<?> cancelBooking(@PathVariable Long id, @AuthenticationPrincipal UserDetails ud) {
        User user = userService.findByUsername(ud.getUsername());
        return ResponseEntity.ok(bookingService.cancelBooking(id, user));
    }
}
