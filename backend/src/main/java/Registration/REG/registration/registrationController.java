package Registration.REG.registration;

import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping(path = "api/v1/registration")
@AllArgsConstructor
public class registrationController {
    private final registrationService registrationService;
    @PostMapping("/user")
    public String register(@RequestBody registrationRequest request){
        return registrationService.registerUser(request);
    }
    @PostMapping("/admin")
    public String registerAdmin(@RequestBody registrationRequest request) {
        return registrationService.registerAdmin(request);
    }
    @GetMapping(path = "confirm")
    public String confirm(@RequestParam("token")String token){
        return registrationService.confirmToken(token);
    }
}
