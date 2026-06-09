package com.bookmyvenue.dto;
import lombok.Data;
import com.bookmyvenue.model.Booking;
import java.time.LocalDate;
@Data
public class BookingRequest {
    private Long hallId;
    private LocalDate bookingDate;
    private Booking.TimeSlot timeSlot;
    private String eventType;
    private String notes;
}
