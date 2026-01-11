package Registration.REG.registration.token;

import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;
@Service
@AllArgsConstructor
public class confirmationTokenService {
    private final confirmationTokenRepo confirmationTokenRepo;
    public void saveConfirmationToken(confirmationToken token) {
        confirmationTokenRepo.save(token);
    }
    public Optional<confirmationToken> getToken(String token) {
        return confirmationTokenRepo.findByToken(token);
    }
    public int setConfirmationDate(String token){
        return confirmationTokenRepo.updateConfirmationDate(token, LocalDateTime.now());
    }
}
