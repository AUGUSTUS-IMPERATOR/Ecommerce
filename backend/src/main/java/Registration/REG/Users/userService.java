package Registration.REG.Users;

import Registration.REG.registration.token.confirmationToken;
import Registration.REG.registration.token.confirmationTokenService;
import lombok.AllArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;
@Service
@AllArgsConstructor
public class userService implements UserDetailsService {
    private final userRepo userRepo;
    private final BCryptPasswordEncoder bCryptPasswordEncoder;
    private final confirmationTokenService confirmTokenService;

    private static final String USER_NOT_FOUND = "User with email %s not found";
    private final Registration.REG.registration.token.confirmationTokenRepo confirmationTokenRepo;

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        return userRepo.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException(String.format(USER_NOT_FOUND, email)));
    }

    public String signUp(User user) {
        boolean userExists = userRepo.findByEmail(user.getEmail()).isPresent();
        if (userExists) {
            throw new IllegalStateException("email already taken");
        }
        String encodedPassword = bCryptPasswordEncoder.encode(user.getPassword());
        user.setPassword(encodedPassword);
        userRepo.save(user);
        String token = UUID.randomUUID().toString();
        confirmationToken confirmationToken = new confirmationToken(
                token,
                LocalDateTime.now(),
                LocalDateTime.now().plusMinutes(15),
                user
        );
        confirmTokenService.saveConfirmationToken(confirmationToken);
        return token;
    }
    public int enableUser(String email) {
        return userRepo.enableUser(email);
    }

    public double numberOfUsers(){
        return userRepo.findAll().stream().count();
    }
}
