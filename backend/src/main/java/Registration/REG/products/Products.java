package Registration.REG.products;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "products", schema = "public")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class Products {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "Id")
    private Long id;
    @Column(name = "Name")
    private String name;
    @Column(name = "Category")
    private String category;
    @Column(name = "Brand")
    private String brand;
    @Column(name = "Price")
    private double price;
    @Column(name = "Stock")
    private int stock;
    @Column(name = "Description")
    private String description;
    @Column(name = "Image")
    private String image;
}
