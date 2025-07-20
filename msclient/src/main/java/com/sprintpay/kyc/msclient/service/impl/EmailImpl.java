// package com.sprintpay.kyc.msclient.service.impl;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.mail.SimpleMailMessage;
// import org.springframework.mail.javamail.JavaMailSender;
// import org.springframework.stereotype.Service;

// import com.sprintpay.kyc.msclient.service.EmailService;

// @Service
// public class EmailImpl implements EmailService {

//     @Autowired
//     private JavaMailSender javaMailSender;

//     @Override
//     public void envoyerEmail(String destinataire, String sujet, String corps) {
//         SimpleMailMessage message = new SimpleMailMessage();
//         message.setTo(destinataire);
//         message.setSubject(sujet);
//         message.setText(corps);

//         javaMailSender.send(message);
//     }

// }
package com.sprintpay.kyc.msclient.service.impl;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import com.sprintpay.kyc.msclient.service.EmailService;

@Service
public class EmailImpl implements EmailService {

    @Autowired
    private JavaMailSender javaMailSender;

    @Override
    public void envoyerEmail(String destinataire, String sujet, String corps, boolean lien) {
        try {
            MimeMessage mimeMessage = javaMailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, true, "UTF-8");

            helper.setTo(destinataire);
            helper.setSubject(sujet);

            // 🔁 Partie du lien conditionnelle
            String lienHtml = lien
                    ? """
                            <p style="font-size: 14px;">
                                👉 <a href="http://localhost:4200/kyc/admin/nouveau-client/step-1" style="color: #1a73e8; text-decoration: none;">
                                    Consulter cette page pour soumettre à nouveau vos ducument à jour.
                                </a>
                            </p>
                            """
                    : "";

            // 📩 Template complet avec insertion du corps + lien (si activé)
            String contenuHtml = String.format(
                    """
                                <html>
                                    <body style="font-family: Arial, sans-serif;">
                                        <br>
                                        <h2 style="color:rgb(205, 112, 112);">Message de la plateforme KYC - Express Exchange.</h2>
                                        <p style="font-weight: 400; font-size: 14px; font-family: Arial, sans-serif; line-height: 1.5;">
                                            %s
                                        </p>
                                        %s
                                        <br>
                                        <p style="font-size: 14px; color: gray;">
                                            —<br>
                                            Ceci est un email envoyé par <strong>Express Exchange</strong>.<br>
                                            Merci de ne pas y répondre.
                                        </p>
                                    </body>
                                </html>
                            """,
                    corps, lienHtml);

            helper.setText(contenuHtml, true); // true = HTML
            javaMailSender.send(mimeMessage);

        } catch (MessagingException e) {
            throw new RuntimeException("Échec de l'envoi de l'email", e);
        }
    }

    @Override
    public void emailVerification(String destinataire, String sujet, String corps, boolean lien) {
        try {
            MimeMessage mimeMessage = javaMailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, true, "UTF-8");

            helper.setTo(destinataire);
            helper.setSubject(sujet);

            // 🔁 Partie du lien conditionnelle
            String lienHtml = lien
                    ? """
                            <p style="font-size: 14px;">
                                👉 <a href="http://localhost:4200/client/form-step/step-1" style="color: #1a73e8; text-decoration: none;">
                                    Cliquer ici pour continuer!!!.
                                </a>
                            </p>
                            """
                    : "";

            // 📩 Template complet avec insertion du corps + lien (si activé)
            String contenuHtml = String.format(
                    """
                                <html>
                                    <body style="font-family: Arial, sans-serif;">
                                        <br>
                                        <h2 style="color:rgb(205, 112, 112);">Message de la plateforme KYC - Express Exchange.</h2>
                                        <p style="font-weight: 400; font-size: 14px; font-family: Arial, sans-serif; line-height: 1.5;">
                                            %s
                                        </p>
                                        %s
                                        <br>
                                        <p style="font-size: 14px; color: gray;">
                                            —<br>
                                            Ceci est un email envoyé par <strong>Express Exchange</strong>.<br>
                                            Merci de ne pas y répondre.
                                        </p>
                                    </body>
                                </html>
                            """,
                    corps, lienHtml);

            helper.setText(contenuHtml, true); // true = HTML
            javaMailSender.send(mimeMessage);

        } catch (MessagingException e) {
            throw new RuntimeException("Échec de l'envoi de l'email", e);
        }
    }

}
