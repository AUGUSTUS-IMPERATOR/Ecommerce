package Registration.REG.registration.token;
import Registration.REG.Users.User;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "Token",schema = "public")
public class confirmationToken {
    @SequenceGenerator(
            name = "Token_sequence",
            sequenceName = "Token_sequence",
            allocationSize = 1
    )
    @Id
    @GeneratedValue(
            strategy = GenerationType.SEQUENCE,
            generator = "Token_sequence"
    )
    private long id;
    @Column(nullable = false)
    private String token;
    @Column(nullable = false)
    private LocalDateTime creationDate;
    @Column(nullable = false)
    private LocalDateTime expirationDate;
    private LocalDateTime confirmationDate;
    @ManyToOne
    @JoinColumn(nullable = false,name = "user_id")
    private User user;

    public confirmationToken(String token,
                             LocalDateTime creationDate,
                             LocalDateTime expirationDate,
                             User user) {
        this.token = token;
        this.creationDate = creationDate;
        this.expirationDate = expirationDate;
        this.user = user;
    }
}
