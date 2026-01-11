package Registration.REG.registration.token;

import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.Optional;
@Repository
@Transactional
public interface confirmationTokenRepo extends JpaRepository<confirmationToken, Long> {
    Optional<confirmationToken> findByToken(String token);
    @Transactional
    @Modifying
    @Query("UPDATE confirmationToken c SET c.confirmationDate = ?2 WHERE c.token = ?1")
    int updateConfirmationDate(String token, LocalDateTime confirmationDate);
}
