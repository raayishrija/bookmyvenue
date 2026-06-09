package com.bookmyvenue.repository;
import com.bookmyvenue.model.Hall;
import com.bookmyvenue.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface HallRepository extends JpaRepository<Hall, Long> {
    List<Hall> findByActiveTrue();
    List<Hall> findByCityIgnoreCaseAndActiveTrue(String city);
    List<Hall> findByOwner(User owner);
}
