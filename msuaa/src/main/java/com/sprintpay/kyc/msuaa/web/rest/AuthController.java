package com.sprintpay.kyc.msuaa.web.rest;

import com.sprintpay.kyc.msuaa.model.Utilisateur;
import com.sprintpay.kyc.msuaa.response.AuthenticationResponse;
import com.sprintpay.kyc.msuaa.service.AuthenticationService;
import com.sprintpay.kyc.msuaa.service.CustomUserDetailsService;
import com.sprintpay.kyc.msuaa.service.JwtService;
import com.sprintpay.kyc.msuaa.service.dto.LoginDTO;
import com.sprintpay.kyc.msuaa.service.dto.UtilisateurDTO;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationService service ;

    private final JwtService jwtService;

    private final CustomUserDetailsService customUserDetailsService;
    @PostMapping("/enregistrer")
    public ResponseEntity<UtilisateurDTO> enregistrer(
            @RequestBody UtilisateurDTO utilisateurDTO
    ) {
        return service.enregistrer(utilisateurDTO);
    }
    @PostMapping("/login")
    public ResponseEntity<AuthenticationResponse> login(
            @RequestBody LoginDTO request
    ) {
        return ResponseEntity.ok(service.login(request));
    }
    @PostMapping("/refresh-token")
    public ResponseEntity<AuthenticationResponse> refreshToken(HttpServletRequest request) {
        final String authHeader = request.getHeader("Authorization");
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        final String refreshToken = authHeader.substring(7);
        final String userEmail = jwtService.extractUsername(refreshToken);

        if (userEmail != null) {
            UserDetails userDetails = customUserDetailsService.loadUserByUsername(userEmail);
            if (jwtService.isTokenValid(refreshToken, userDetails)) {
                String newAccessToken = jwtService.generateToken(userDetails);
                return ResponseEntity.ok(AuthenticationResponse.builder()
                        .accessToken(newAccessToken)
                        .refreshToken(refreshToken) // on peut aussi régénérer un nouveau refreshToken ici
                        .build());
            }
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
    }
    @GetMapping("/user-info")
    public ResponseEntity<UtilisateurDTO> getUserInfo(HttpServletRequest request) {
        // Récupérer le token de l'en-tête Authorization
        String token = request.getHeader("Authorization").substring(7); // Supprimer "Bearer "

        // Récupérer l'utilisateur à partir du service
        UtilisateurDTO utilisateurDTO = service.getUserInfo(token);

        return ResponseEntity.ok(utilisateurDTO);
    }




}
