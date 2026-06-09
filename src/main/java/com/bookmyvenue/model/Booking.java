package com.bookmyvenue.model;
import jakarta.persistence.*;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.time.LocalDate;
@Entity @Table(name="bookings") @Data
public class Booking {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne @JoinColumn(name="hall_id") @JsonIgnoreProperties({"owner"}) private Hall hall;
    @ManyToOne @JoinColumn(name="user_id") @JsonIgnoreProperties({"password"}) private User user;
    @Column(nullable=false) private LocalDate bookingDate;
    @Enumerated(EnumType.STRING) private TimeSlot timeSlot;
    @Enumerated(EnumType.STRING) private BookingStatus status = BookingStatus.PENDING;
    private Double totalPrice;
    private String eventType;
    private String notes;
    public enum TimeSlot { MORNING, EVENING, FULL_DAY }
    public enum BookingStatus { PENDING, CONFIRMED, REJECTED, CANCELLED }
}
