package com.sprintpay.kyc.msuaa.service.impl;

import com.sprintpay.kyc.msuaa.model.Utilisateur;
import com.sprintpay.kyc.msuaa.model.enumeration.Role;
import com.sprintpay.kyc.msuaa.repository.ApplicationRepository;
import com.sprintpay.kyc.msuaa.repository.UtilisateurRepository;
import com.sprintpay.kyc.msuaa.response.AuthenticationResponse;
import com.sprintpay.kyc.msuaa.service.AuthenticationService;
import com.sprintpay.kyc.msuaa.service.JwtService;
import com.sprintpay.kyc.msuaa.service.dto.LoginDTO;
import com.sprintpay.kyc.msuaa.service.dto.UtilisateurDTO;
import com.sprintpay.kyc.msuaa.service.mapper.UtilisateurMapper;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PostMapping;

@Service
@RequiredArgsConstructor
public class AuthenticationServiceImpl implements AuthenticationService {


    private final UtilisateurRepository repository;
    private final ApplicationRepository applicationRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final UtilisateurMapper utilisateurMapper;
    @Override
    public ResponseEntity<UtilisateurDTO> enregistrer(UtilisateurDTO utilisateurDTO) {
        // Récupération sécurisée de l'application
        var optionalApp = applicationRepository.findById(utilisateurDTO.getApplication().getId());

        if (optionalApp.isEmpty()) {
            throw new RuntimeException("L'application ayant cet ID n'existe pas.");
        }

        // Construction de l'utilisateur
        Utilisateur user = Utilisateur.builder()
                .nom(utilisateurDTO.getNom())
                .prenom(utilisateurDTO.getPrenom())
                .telephone(utilisateurDTO.getTelephone())
                .adresse(utilisateurDTO.getAdresse())
                .dateDeNaissance(utilisateurDTO.getDateDeNaissance())
                .email(utilisateurDTO.getEmail())
                .motDePasse(passwordEncoder.encode(utilisateurDTO.getMotDePasse()))
                .role(Role.BACKOFFICE)
                .isActive(true)
                .application(optionalApp.get())
                .build();

        repository.save(user);

        return new ResponseEntity<>(utilisateurMapper.apply(user), HttpStatus.CREATED);
    }

    @Override
    public UtilisateurDTO getUserInfo(String token) {
        String userEmail = jwtService.extractUsername(token);
        Utilisateur utilisateur = repository.findByEmail(userEmail)
                .orElseThrow(() -> new UsernameNotFoundException("Utilisateur non trouvé"));
        return utilisateurMapper.apply(utilisateur);
    }
    @Override
    public AuthenticationResponse login(LoginDTO loginDTO) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        loginDTO.getEmail(),
                        loginDTO.getMotDePasse()
                )
        );

        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        String accessToken = jwtService.generateToken(userDetails);

        // Génère un refresh token avec une durée variable
        String refreshToken = loginDTO.getRememberMe()
                ? jwtService.generateRefreshToken(userDetails, 30) // 30 jours
                : jwtService.generateRefreshToken(userDetails, 7);  // 7 jours par défaut

        return AuthenticationResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .build();
    }


    //Retrieve list of client




}





