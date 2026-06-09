package com.bookmyvenue.service;
import com.bookmyvenue.model.Booking;
import com.bookmyvenue.model.Hall;
import com.bookmyvenue.model.User;
import com.bookmyvenue.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
@Service
public class BookingService {
    @Autowired private BookingRepository bookingRepository;
    @Autowired private HallService hallService;
    public Booking createBooking(Long hallId, LocalDate date, Booking.TimeSlot slot, String eventType, String notes, User user) {
        Hall hall = hallService.getHallById(hallId);
        if (isSlotBooked(hall, date, slot)) throw new RuntimeException("This slot is already booked");
        Booking booking = new Booking();
        booking.setHall(hall); booking.setUser(user); booking.setBookingDate(date);
        booking.setTimeSlot(slot); booking.setEventType(eventType); booking.setNotes(notes);
        double price = slot == Booking.TimeSlot.FULL_DAY ? hall.getPricePerSlot() * 2 : hall.getPricePerSlot();
        booking.setTotalPrice(price);
        return bookingRepository.save(booking);
    }
    public boolean isSlotBooked(Hall hall, LocalDate date, Booking.TimeSlot slot) {
        if (slot == Booking.TimeSlot.FULL_DAY) {
            return bookingRepository.existsByHallAndBookingDateAndTimeSlotAndStatusNot(hall, date, Booking.TimeSlot.MORNING, Booking.BookingStatus.CANCELLED) ||
                   bookingRepository.existsByHallAndBookingDateAndTimeSlotAndStatusNot(hall, date, Booking.TimeSlot.EVENING, Booking.BookingStatus.CANCELLED) ||
                   bookingRepository.existsByHallAndBookingDateAndTimeSlotAndStatusNot(hall, date, Booking.TimeSlot.FULL_DAY, Booking.BookingStatus.CANCELLED);
        }
        return bookingRepository.existsByHallAndBookingDateAndTimeSlotAndStatusNot(hall, date, slot, Booking.BookingStatus.CANCELLED) ||
               bookingRepository.existsByHallAndBookingDateAndTimeSlotAndStatusNot(hall, date, Booking.TimeSlot.FULL_DAY, Booking.BookingStatus.CANCELLED);
    }
    public List<Booking> getBookingsByDate(Long hallId, LocalDate date) {
        Hall hall = hallService.getHallById(hallId);
        return bookingRepository.findByHallAndBookingDate(hall, date);
    }
    public List<Booking> getUserBookings(User user) { return bookingRepository.findByUser(user); }
    public List<Booking> getHallBookings(Long hallId, User owner) {
        Hall hall = hallService.getHallById(hallId);
        if (!hall.getOwner().getId().equals(owner.getId())) throw new RuntimeException("Unauthorized");
        return bookingRepository.findByHall(hall);
    }
    public Booking updateStatus(Long bookingId, Booking.BookingStatus status, User owner) {
        Booking booking = bookingRepository.findById(bookingId).orElseThrow(() -> new RuntimeException("Booking not found"));
        if (!booking.getHall().getOwner().getId().equals(owner.getId())) throw new RuntimeException("Unauthorized");
        booking.setStatus(status);
        return bookingRepository.save(booking);
    }
    public Booking cancelBooking(Long bookingId, User user) {
        Booking booking = bookingRepository.findById(bookingId).orElseThrow(() -> new RuntimeException("Booking not found"));
        if (!booking.getUser().getId().equals(user.getId())) throw new RuntimeException("Unauthorized");
        booking.setStatus(Booking.BookingStatus.CANCELLED);
        return bookingRepository.save(booking);
    }
}
