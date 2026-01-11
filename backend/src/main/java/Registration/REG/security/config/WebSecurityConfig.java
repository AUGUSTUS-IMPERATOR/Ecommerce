package Registration.REG.security.config;

import lombok.AllArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
@AllArgsConstructor
public class WebSecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .csrf().disable()
                .authorizeHttpRequests(authorize -> authorize
                        .requestMatchers("/api/v*/registration/**",
                                "/products", "/products/**",
                                "/users/**","/imgs/**",
                                "/StripeWebHook","/purchase/**",
                                "/login","/checkout/**").permitAll()
                        .requestMatchers("/admin/**","/admin/products").hasRole("ADMIN")
                        .requestMatchers("/cart").authenticated()
                        .anyRequest().authenticated()
                )
                .httpBasic();
        return http.build();
    }
}
