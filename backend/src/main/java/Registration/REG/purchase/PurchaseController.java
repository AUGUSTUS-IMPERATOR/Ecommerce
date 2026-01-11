package Registration.REG.purchase;

import Registration.REG.Users.User;
import Registration.REG.Users.userRepo;
import lombok.AllArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@AllArgsConstructor
@RequestMapping("/purchase")
public class PurchaseController {
    private final PurchaseService purchaseService;
    private final userRepo userrepo;

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Purchase>> getPurchaseByUserId(@PathVariable Long userId) {
        User user = userrepo.findById(userId).orElseThrow(()->new RuntimeException("User not found"));
        List<Purchase> purchases = purchaseService.getPurchasesByUser(user);
        return ResponseEntity.ok(purchases);
    }

    @GetMapping("/{purchaseId}")
    public ResponseEntity<Purchase> getPurchaseById(@PathVariable Long purchaseId) {
        Purchase purchase = purchaseService.getPurchaseById(purchaseId).orElseThrow(()-> new RuntimeException("Purchase not found"));
        return ResponseEntity.ok(purchase);
    }
    @GetMapping("/Allpurchases")
    public ResponseEntity<List<Purchase>> getAllPurchases() {
        List<Purchase> purchases = purchaseService.getAllPurchases();
        return ResponseEntity.ok(purchases);
    }
    @GetMapping("/totalAmount")
    public ResponseEntity<Double> getTotalAmountForAllPurchases() {
        double totalAmount = purchaseService.getTotalAmountForAllPurchases();
        return ResponseEntity.ok(totalAmount);
    }

    @GetMapping("/histogram")
    public Map<LocalDate, Double> getHistogram(
            @RequestParam("start") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate start,
            @RequestParam("end") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate end) {
        Map<LocalDate, Double> result = purchaseService.getPuchasesByDate(start, end);
        System.out.println("Histogram result: " + result); 
        return result;
    }

    @GetMapping("/numberOfPurchasesByCategory")
    public ResponseEntity<Map<String,Integer>> getNumberOfPurchasesByCategory(){
        Map<String, Integer> numberOfPurchasesByCategory = purchaseService.totalProductsByCategory();
        return ResponseEntity.ok(numberOfPurchasesByCategory);
    }

    @GetMapping("/latestfivePurchases")
    public ResponseEntity<List<Purchase>> getLatestFivePurchases() {
        List<Purchase> purchases = purchaseService.getLatestPurchases();
        return ResponseEntity.ok(purchases);
    }

    @GetMapping("/latestUserPurchase/{user_id}")
    public ResponseEntity<Purchase> getLatestUserPurchase(@PathVariable("user_id") Long userId) {
        Optional<Purchase> latestPurchase = purchaseService.getLatestUserPurchase(userId);
        return latestPurchase.map(purchase -> ResponseEntity.ok().body(purchase)).orElseGet(() -> ResponseEntity.notFound().build());
    }
}
