package Registration.REG.Users;

import lombok.AllArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/users")
@AllArgsConstructor
public class userController {
    private final userService userservice;
    @GetMapping("/{username}")
    public UserDetails loadUserByUsername(@PathVariable String username) throws UsernameNotFoundException {
        return userservice.loadUserByUsername(username);
    }
    @GetMapping("/numberOfUsers")
    public Double GetNumberOfUsers() {
        return userservice.numberOfUsers();
    }
}