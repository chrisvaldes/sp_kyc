package com.sprintpay.kyc.msuaa.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Info;                       // annotation Info
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.security.SecurityScheme;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;

import io.swagger.v3.oas.models.OpenAPI;                              // modèle OpenAPI
// On évite l'import direct de io.swagger.v3.oas.models.info.Info
// afin de ne pas entrer en conflit avec l'annotation Info

@Configuration
public class OpenApiConfiguration {

    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new io.swagger.v3.oas.models.info.Info()
                        .title("Msuaa Api")
                        .version("1.0")
                        .description("API pour la gestion des utilisateurs"));
    }
}
