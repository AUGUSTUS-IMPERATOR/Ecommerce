package Registration.REG.registration.login;
import Registration.REG.Users.User;
import Registration.REG.Users.userRepo;
import lombok.AllArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@AllArgsConstructor
@Service
public class loginService {
    private final userRepo userrepo;
    private final PasswordEncoder passwordEncoder;
    public User login(loginRequest request) {
        User user = userrepo.findByEmail(request.getEmail() ).orElseThrow(()->new RuntimeException("User not found"));
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Wrong password");
        } else if (!user.isEnabled()) {
            throw new RuntimeException("User is disabled");
        }
        return user;
    }
}
