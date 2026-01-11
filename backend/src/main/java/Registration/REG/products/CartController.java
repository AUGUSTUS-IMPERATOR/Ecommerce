package Registration.REG.products;

import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/cart")
@AllArgsConstructor
public class CartController {
    private final CartServices cartServices;

    @PostMapping("/{user_Id}/add/{product_Id}")
    public Cart addProductToCart(@PathVariable Long user_Id, @PathVariable Long product_Id) {
        return cartServices.addProductToCart(user_Id, product_Id);
    }
    @GetMapping("/{user_Id}")
    public Cart getUserCart(@PathVariable Long user_Id) {
        return cartServices.getUserCart(user_Id);
    }

    @DeleteMapping("/{userId}/{productId}")
    public ResponseEntity<String> deleteItemFromCart(@PathVariable Long userId, @PathVariable Long productId) {
        cartServices.deleteItemFromCart(userId, productId);
        return ResponseEntity.ok("Item removed from cart successfully");
    }
}
