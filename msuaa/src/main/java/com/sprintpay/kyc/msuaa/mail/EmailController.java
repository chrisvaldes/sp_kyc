package com.sprintpay.kyc.msuaa.mail;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/service/email")
public class EmailController {
    private final EmailService emailService;

//    @PostMapping("/send")
//    public ResponseEntity<String> sendEmail(
//            @RequestParam String to,
//            @RequestParam String subject,
//            @RequestParam String text) {
//        try {
//            emailService.sendTestEmail(to, subject, text);
//            return ResponseEntity.ok("Email envoyé avec succès à " + to);
//        } catch (Exception e) {
//            return ResponseEntity.status(500).body("Échec de l'envoi de l'email : " + e.getMessage());
//        }
//    }
}