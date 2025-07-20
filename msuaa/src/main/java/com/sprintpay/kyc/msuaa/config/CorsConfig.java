package com.sprintpay.kyc.msuaa.config;


import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig implements WebMvcConfigurer {

//    @Override
//    public void addCorsMappings(CorsRegistry registry) {
//        registry.addMapping("/**") // Applique la configuration à tous les endpoints
//                .allowedOrigins("http://localhost:4200") // Autorise cette origine
//                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS") // Autorise ces méthodes HTTP
//                .allowedHeaders("*") // Autorise tous les en-têtes
//                .allowCredentials(true); // Autorise les informations d'identification (cookies, en-têtes d'autorisation)
//    }

}

