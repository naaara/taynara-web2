package br.ueg.trindade.taynara_web2;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.security.autoconfigure.UserDetailsServiceAutoConfiguration;

@SpringBootApplication(exclude = UserDetailsServiceAutoConfiguration.class)
public class TaynaraWeb2Application {

	public static void main(String[] args) {
		SpringApplication.run(TaynaraWeb2Application.class, args);
	}

}
