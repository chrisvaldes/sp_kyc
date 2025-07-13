package com.sprintpay.kyc.msuaa.service;

import com.sprintpay.kyc.msuaa.model.Application;
import com.sprintpay.kyc.msuaa.model.Utilisateur;
import com.sprintpay.kyc.msuaa.model.enumeration.Role;
import com.sprintpay.kyc.msuaa.repository.ApplicationRepository;
import com.sprintpay.kyc.msuaa.repository.UtilisateurRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Date;
import java.util.Optional;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private UtilisateurRepository utilisateurRepository;

    private final PasswordEncoder passwordEncoder;

    public DataInitializer(PasswordEncoder passwordEncoder) {
        this.passwordEncoder = passwordEncoder;
    }


    @Override
    @Transactional
    public void run(String... args) throws Exception {
        // Vérifie si la table Utilisateur est vide
        long count = utilisateurRepository.count();
        if (count == 0) {
            // Crée l'application
            Application app = new Application();
            app.setNom("MonApplication");
            app.setClePrivee("clePriveeExemple");
            app.setPublicKey("publicKeyExemple");
            app = applicationRepository.save(app);

            // Crée l'utilisateur ADMIN
            Utilisateur admin = new Utilisateur();
            admin.setNom("Admin");
            admin.setPrenom("Super");
            admin.setEmail("admin@example.com");
            admin.setTelephone("0102030405");
            admin.setMotDePasse(passwordEncoder.encode("MotDePasseAdmin")); // À encoder en production !
            admin.setAdresse("Adresse Admin");
            admin.setRole(Role.ADMIN);
            admin.setIsActive(true);
            admin.setApplication(app);
            admin.setDateDeNaissance(new Date());

            utilisateurRepository.save(admin);

            System.out.println("Application et utilisateur ADMIN créés !");
        } else {
            System.out.println("La table Utilisateur n'est pas vide, aucune initialisation effectuée.");
        }
    }
}