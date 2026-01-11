package Registration.REG.products;

import lombok.AllArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;

@RestController
@RequestMapping("/admin")
@AllArgsConstructor
public class adminController {
    private final ProductServices productServices;

    @PostMapping(value = "/products", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Products addProduct(
            @RequestParam("name") String name,
            @RequestParam("category") String category,
            @RequestParam("brand") String brand,
            @RequestParam("price") double price,
            @RequestParam("stock") int stock,
            @RequestParam("description") String description,
            @RequestParam("image") MultipartFile image) {

        String imageName = name.replace(" ", "_") + ".jpg";
        String imagePath = "C:/local/imgs/" + category + "/" + imageName;

        try {
            File dest = new File(imagePath);
            image.transferTo(dest);
        } catch (IOException e) {
            throw new RuntimeException("Failed to store file " + imageName, e);
        }

        Products product = new Products();
        product.setName(name);
        product.setCategory(category);
        product.setBrand(brand);
        product.setPrice(price);
        product.setStock(stock);
        product.setDescription(description);
        product.setImage(imageName);

        return productServices.addProduct(product);
    }

    @PutMapping("/products/{id}")
    public Products updateProduct(@PathVariable Long id, @RequestBody Products updatedProducts) {
        return productServices.updateProduct(id,updatedProducts);
    }
    @DeleteMapping("/products/{id}")
    public void deleteProduct(@PathVariable Long id) {
        productServices.deleteProductById(id);
    }
}
