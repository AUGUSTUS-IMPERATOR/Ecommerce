package Registration.REG.products;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import Registration.REG.Users.User;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "Cart",schema = "public")
@Getter
@Setter
public class Cart {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;
    @OneToMany(mappedBy = "cart",cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonManagedReference
    private List<CartItem> items = new ArrayList<>();
    @OneToOne
    @JoinColumn(name = "user_id")
    private User user;
}