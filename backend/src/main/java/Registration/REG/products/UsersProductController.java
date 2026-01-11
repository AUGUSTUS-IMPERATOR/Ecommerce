package Registration.REG.products;

import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/products")
@AllArgsConstructor
public class UsersProductController {
    private final ProductServices productsServices;
    private final ProductServices productServices;

    @GetMapping
    public List<Products> getAllProducts() {
        return productsServices.productsList();
    }
    @GetMapping("/{id}")
    public Products getProductById(@PathVariable Long id) {
        return productServices.productsById(id);
    }
}
