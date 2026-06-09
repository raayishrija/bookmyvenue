package com.bookmyvenue.repository;
import com.bookmyvenue.model.Booking;
import com.bookmyvenue.model.Hall;
import com.bookmyvenue.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;
public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByUser(User user);
    List<Booking> findByHall(Hall hall);
    List<Booking> findByHallAndBookingDate(Hall hall, LocalDate date);
    boolean existsByHallAndBookingDateAndTimeSlotAndStatusNot(Hall hall, LocalDate date, Booking.TimeSlot slot, Booking.BookingStatus status);
}
