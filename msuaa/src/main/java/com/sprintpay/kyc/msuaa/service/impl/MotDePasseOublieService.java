package com.sprintpay.kyc.msuaa.service.impl;

import com.sprintpay.kyc.msuaa.mail.EmailService;
import com.sprintpay.kyc.msuaa.model.Utilisateur;
import com.sprintpay.kyc.msuaa.repository.UtilisateurRepository;
import com.sprintpay.kyc.msuaa.service.dto.ResetPasswordDTO;
import jakarta.mail.MessagingException;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;


import java.util.Random;

@Service
@RequiredArgsConstructor
public class MotDePasseOublieService {

    private final UtilisateurRepository utilisateurRepository;

    private final EmailService emailService;
    private final PasswordEncoder passwordEncoder;




    public void sendForgotPasswordEmail(String email) throws MessagingException {
        Utilisateur user = utilisateurRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User with email " + email + " not found"));

        // Générer l'OTP
        String otp = generateOTP();
        user.setOtp(otp);

        // Sauvegarder l'OTP dans la base
        utilisateurRepository.save(user);
        // Appeler le service de mail avec le template
        emailService.envoyerOtp(
                user.getEmail(),
                "Réinitialisation de votre mot de passe",
                otp // On envoie juste l'OTP, le service va construire le lien complet
        );
    }

    private String generateOTP() {
        // Generate a random 6-digit OTP
        Random random = new Random();
        int otp = 100000 + random.nextInt(900000);
        return String.valueOf(otp);
    }

    public void verifierOTP(String email, String otp) {
        Utilisateur user = utilisateurRepository.findByEmail(email).get();
        if (user == null) {
            throw new RuntimeException("User with email " + email + " not found");
        }



    }
    public void reinitialiserMotDePasse(ResetPasswordDTO resetPasswordDTO) {
        Utilisateur user = utilisateurRepository.findByOtp(resetPasswordDTO.getOtp())
                .orElseThrow(() -> new RuntimeException("Code OTP invalide"));

        user.setMotDePasse(passwordEncoder.encode(resetPasswordDTO.getMotDePasse()));
        utilisateurRepository.save(user);
    }

}
