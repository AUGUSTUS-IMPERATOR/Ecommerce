package Registration.REG.products;

import Registration.REG.Users.User;
import Registration.REG.Users.userRepo;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class CartServices {
    private final CartRepo cartrepo;
    private final CartItemRepo cartItemRepo;
    private final ProductRepository productrepo;
    private final userRepo userrepo;

    public Cart addProductToCart(Long user_id, Long product_id) {
        User user = userrepo.findById(user_id)
                .orElseThrow(() -> new RuntimeException("User Not Found"));
        Products product = productrepo.findById(product_id)
                .orElseThrow(() -> new RuntimeException("Product Not Found"));

        Cart cart = cartrepo.findByUser(user)
                .orElseGet(() -> {
                    Cart newCart = new Cart();
                    newCart.setUser(user);
                    return cartrepo.save(newCart);
                });

        CartItem existingCartItem = cart.getItems().stream()
                .filter(item -> item.getProduct().equals(product))
                .findFirst()
                .orElse(null);

        if (existingCartItem != null) {
            existingCartItem.setQuantity(existingCartItem.getQuantity() + 1);
        } else {
            CartItem newCartItem = new CartItem();
            newCartItem.setCart(cart);
            newCartItem.setProduct(product);
            newCartItem.setQuantity(1);
            cart.getItems().add(newCartItem);
        }

        return cartrepo.save(cart);
    }
    public Cart getUserCart(Long user_id) {
        User user = userrepo.findById(user_id)
                .orElseThrow(() -> new RuntimeException("User Not Found"));
        return cartrepo.findByUser(user).orElse(new Cart());
    }

    public void clearUserCart(Long userId) {
        Cart cart = getUserCart(userId);
        cart.getItems().clear();
        cartrepo.save(cart);
    }
    public CartItem findByCartandProduct(Long user_id, Long product_id){
        Products products = productrepo.findById(product_id).orElseThrow(()-> new RuntimeException("Product Not Found"));
        User user = userrepo.findById(user_id).orElseThrow(()-> new RuntimeException("User Not Found"));
        Cart cart = cartrepo.findByUser(user).orElseThrow(()-> new RuntimeException("User Not Found"));
        return cartItemRepo.findByProductAndCart(products,cart).orElseThrow(()-> new RuntimeException("Product Not Found"));
    }
    public void deleteItemFromCart(Long userId, Long productId) {
        Cart cart = getUserCart(userId);
        CartItem cartItem = findByCartandProduct(userId, productId);

        cart.getItems().remove(cartItem);
        cartItemRepo.delete(cartItem);
        cartrepo.save(cart);
    }
}
