package Registration.REG.Stripe;

import Registration.REG.Users.userRepo;
import Registration.REG.products.Cart;
import Registration.REG.products.CartServices;
import Registration.REG.purchase.Purchase;
import Registration.REG.purchase.PurchaseService;
import com.stripe.exception.SignatureVerificationException;
import com.stripe.model.Event;
import com.stripe.model.checkout.Session;
import com.stripe.net.Webhook;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import Registration.REG.Users.User;

@RestController
@AllArgsConstructor
@RequestMapping("/StripeWebHook")
public class WebHookController {
    private static final String STRIPE_WEBHOOK_SECRET = "webhook_signature";
    private final userRepo userrepo;
    private final CartServices cartServices;
    private final PurchaseService purchaseService;
    @PostMapping
    public ResponseEntity<Void> handleStripeEvent(@RequestBody String payload, @RequestHeader("Stripe-Signature") String sigHeader) {
        Event event;
        try {
            event = Webhook.constructEvent(payload, sigHeader, STRIPE_WEBHOOK_SECRET);
        } catch (SignatureVerificationException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }

        if ("checkout.session.completed".equals(event.getType())) {
            Session session = (Session) event.getData().getObject();

            String customerEmail = session.getCustomerDetails().getEmail();
            if (customerEmail == null) {
                System.out.println("No email found in session.");
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
            }

            User user = userrepo.findByEmail(customerEmail)
                    .orElseThrow(() -> new RuntimeException("User Not Found"));

            System.out.println("User Found:");
            System.out.println("ID: " + user.getId());
            System.out.println("First Name: " + user.getFirstname());
            System.out.println("Last Name: " + user.getLastname());
            System.out.println("Email: " + user.getEmail());

            Long userId = user.getId();
            Cart cart = cartServices.getUserCart(userId);

            Purchase purchase = purchaseService.createPurchaseFromCart(cart, user);

            purchaseService.savePurchase(purchase);

            cartServices.clearUserCart(userId);
        }

        return ResponseEntity.ok().build();
    }

}
