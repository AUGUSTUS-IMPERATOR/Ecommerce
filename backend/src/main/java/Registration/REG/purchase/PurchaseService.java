package Registration.REG.purchase;

import Registration.REG.Users.User;
import Registration.REG.products.Cart;
import Registration.REG.products.CartItem;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class PurchaseService {
    private final PurchaseRepo purchaseRepo;
    private final Registration.REG.Users.userRepo userRepo;

    public Purchase createPurchaseFromCart(Cart cart, User user) {
        Purchase purchase = new Purchase();
        purchase.setUser(user);
        purchase.setPurchaseDate(LocalDateTime.now());
        for (CartItem cartItem : cart.getItems()) {
            PurchasedItem purchasedItem = new PurchasedItem();
            purchasedItem.setProduct(cartItem.getProduct());
            purchasedItem.setQuantity(cartItem.getQuantity());
            purchasedItem.setPurchase(purchase);

            purchase.getPurchasedItems().add(purchasedItem);
        }
        return purchase;
    }

    public void savePurchase(Purchase purchase) {
        purchaseRepo.save(purchase);
    }

    public List<Purchase> getPurchasesByUser(User user) {
        return purchaseRepo.findByUser(user);
    }

    public Optional<Purchase> getPurchaseById(Long purchaseId) {
        return purchaseRepo.findById(purchaseId);
    }

    public List<Purchase> getAllPurchases() {
        return purchaseRepo.findAll();
    }
    public double getTotalAmountForAllPurchases() {
        return purchaseRepo.findAll().stream()
                .mapToDouble(Purchase::getTotalAmount)
                .sum();
    }
    public Map<LocalDate, Double> getPuchasesByDate(LocalDate start, LocalDate end) {
        List<Purchase> purchases = purchaseRepo.findByPurchaseDateBetween(start.atStartOfDay(), end.atTime(23, 59, 59));
        System.out.println("Fetched purchases: " + purchases);
        return purchases.stream()
                .collect(Collectors.groupingBy(
                        purchase -> purchase.getPurchaseDate().toLocalDate(),
                        Collectors.summingDouble(Purchase::getTotalAmount)));
    }

    public Map<String, Integer> totalProductsByCategory() {
        List<Purchase> purchases = purchaseRepo.findAll();
        Map<String, Integer> categoryTot = new HashMap<>();

        for (Purchase purchase : purchases) {
            for (PurchasedItem purchasedItem : purchase.getPurchasedItems()) {
                String category = purchasedItem.getProduct().getCategory();
                Integer quantity = purchasedItem.getQuantity();

                categoryTot.put(category, categoryTot.getOrDefault(category, 0) + quantity);
            }
        }

        return categoryTot;
    }
    public List<Purchase> getLatestPurchases() {
        return purchaseRepo.findTop5ByOrderByPurchaseDateDesc();
    }

    public Optional<Purchase> getLatestUserPurchase(Long user_Id){
        User user = userRepo.findById(user_Id).orElseThrow(()->new RuntimeException("User not found"));
        return purchaseRepo.findTopByUserOrderByPurchaseDateDesc(user);
    }
}
