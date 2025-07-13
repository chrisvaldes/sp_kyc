package com.sprintpay.kyc.msuaa.mail;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.thymeleaf.context.Context;
import org.thymeleaf.spring6.SpringTemplateEngine;

@Service
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;
    private final SpringTemplateEngine templateEngine;

    @Value("${mail.from}")
    private String from;

    @Value("${app.otp.url}")
    private String otpUrl;

    public void envoyerOtp(String to, String subject, String otp) throws MessagingException {
        // Générer l’URL complète
        String fullResetLink = otpUrl + otp;

        // Préparer le contexte Thymeleaf
        Context context = new Context();
        context.setVariable("otp", otp);
        context.setVariable("resetLink", fullResetLink);
        context.setVariable("appName", "SprintPay KYC");

        // Appliquer le template
        String htmlContent = templateEngine.process("otp-template.html", context);

        // Préparer le message
        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

        helper.setFrom(from);
        helper.setTo(to);
        helper.setSubject(subject);
        helper.setText(htmlContent, true); // true = HTML

        mailSender.send(message);
    }
}
