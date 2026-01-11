package Registration.REG.purchase;

import Registration.REG.Users.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
@Repository
public interface PurchaseRepo extends JpaRepository<Purchase, Long> {
    List<Purchase> findByUser(User user);
    List<Purchase> findByPurchaseDateBetween(LocalDateTime start, LocalDateTime end);
    List<Purchase> findTop5ByOrderByPurchaseDateDesc();
    Optional<Purchase> findTopByUserOrderByPurchaseDateDesc(User user);
}