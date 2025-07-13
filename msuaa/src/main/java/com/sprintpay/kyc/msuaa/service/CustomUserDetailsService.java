package com.sprintpay.kyc.msuaa.service;

import com.sprintpay.kyc.msuaa.model.Utilisateur;
import com.sprintpay.kyc.msuaa.model.UtilisateurDetails;
import com.sprintpay.kyc.msuaa.repository.UtilisateurRepository;
import lombok.RequiredArgsConstructor;
import lombok.Setter;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {

    private final UtilisateurRepository utilisateurRepository;

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        Utilisateur utilisateur = utilisateurRepository
                .findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("Utilisateur introuvable : " + email));

        // Bloque l'accès si isActive == false ou null
        if (utilisateur.getIsActive() == null || !utilisateur.getIsActive()) {
            throw new UsernameNotFoundException("Utilisateur inactif : " + email);
        }

        return new UtilisateurDetails(utilisateur); // ou simplement `new UtilisateurDetails(utilisateur)`
    }
}