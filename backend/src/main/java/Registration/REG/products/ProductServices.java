package Registration.REG.products;

import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class ProductServices {
    private final ProductRepository productsRepo;
    public List<Products> productsList(){
        return productsRepo.findAll();
    }
    public Products productsById(Long id){
        return productsRepo.findById(id).orElseThrow(()-> new RuntimeException("Product not found"));
    }
    public Products addProduct(Products newProducts){
        return productsRepo.save(newProducts);
    }
    public Products updateProduct(Long id,Products updatedProduct){
        Products product = productsRepo.findById(id).orElseThrow(()-> new RuntimeException("Product not found"));
        product.setName(updatedProduct.getName());
        product.setCategory(updatedProduct.getCategory());
        product.setStock(updatedProduct.getStock());
        product.setPrice(updatedProduct.getPrice());
        product.setDescription(updatedProduct.getDescription());
        product.setImage(updatedProduct.getImage());
        return productsRepo.save(product);

    }
    public void deleteProducts(Products products) {
        productsRepo.delete(products);
    }
    public void deleteProductById(Long id){
        productsRepo.deleteById(id);
    }
}
