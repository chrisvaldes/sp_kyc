package com.sprintpay.kyc.msweb.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.ClassPathResource;
import org.springframework.http.MediaType;
import org.springframework.web.reactive.function.server.RequestPredicates;
import org.springframework.web.reactive.function.server.RouterFunction;
import org.springframework.web.reactive.function.server.RouterFunctions;
import org.springframework.web.reactive.function.server.ServerResponse;

@Configuration
public class SpaRedirectRouter {

    @Bean
    public RouterFunction<ServerResponse> staticResources() {
        return RouterFunctions.resources("/**", new ClassPathResource("static/"));
    }

    //@Bean
    public RouterFunction<ServerResponse> angularFallback() {
        return RouterFunctions.route(
                RequestPredicates.GET("/**")
                        .and(RequestPredicates.accept(MediaType.TEXT_HTML))
                        .and(req -> !req.path().startsWith("/services"))
                .and(req -> !req.path().startsWith("/webjars"))
                        .and(req -> !req.path().startsWith("/swagger-ui.html")),
                req -> ServerResponse.ok()
                        .contentType(MediaType.TEXT_HTML)
                        .bodyValue(new ClassPathResource("static/index.html"))
        );
    }
}
