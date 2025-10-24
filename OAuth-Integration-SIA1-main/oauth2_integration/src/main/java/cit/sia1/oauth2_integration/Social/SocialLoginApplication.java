package cit.sia1.oauth2_integration.Social;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;

@SpringBootApplication
//@SpringBootApplication(exclude = {DataSourceAutoConfiguration.class})
public class SocialLoginApplication {
    public static void main(String[] args) {
        SpringApplication.run(SocialLoginApplication.class, args);
    }
}
