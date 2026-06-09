package com.bookmyvenue.service;
import com.bookmyvenue.model.Hall;
import com.bookmyvenue.model.User;
import com.bookmyvenue.repository.HallRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
@Service
public class HallService {
    @Autowired private HallRepository hallRepository;
    public List<Hall> getAllHalls() { return hallRepository.findByActiveTrue(); }
    public List<Hall> getHallsByCity(String city) { return hallRepository.findByCityIgnoreCaseAndActiveTrue(city); }
    public Hall getHallById(Long id) { return hallRepository.findById(id).orElseThrow(() -> new RuntimeException("Hall not found")); }
    public List<Hall> getHallsByOwner(User owner) { return hallRepository.findByOwner(owner); }
    public Hall saveHall(Hall hall) { return hallRepository.save(hall); }
    public Hall updateHall(Long id, Hall updated, User owner) {
        Hall hall = getHallById(id);
        if (!hall.getOwner().getId().equals(owner.getId())) throw new RuntimeException("Unauthorized");
        hall.setName(updated.getName()); hall.setCity(updated.getCity());
        hall.setAddress(updated.getAddress()); hall.setDescription(updated.getDescription());
        hall.setCapacity(updated.getCapacity()); hall.setPricePerSlot(updated.getPricePerSlot());
        hall.setImageUrl(updated.getImageUrl()); hall.setAmenities(updated.getAmenities());
        return hallRepository.save(hall);
    }
    public void deleteHall(Long id, User owner) {
        Hall hall = getHallById(id);
        if (!hall.getOwner().getId().equals(owner.getId())) throw new RuntimeException("Unauthorized");
        hall.setActive(false); hallRepository.save(hall);
    }
}
