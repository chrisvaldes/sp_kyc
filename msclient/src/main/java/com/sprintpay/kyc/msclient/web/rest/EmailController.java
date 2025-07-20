package com.sprintpay.kyc.msclient.web.rest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.sprintpay.kyc.msclient.service.dto.EmailDTO;
import com.sprintpay.kyc.msclient.service.impl.EmailImpl;


@RestController
@RequestMapping("api/email")
public class EmailController {

    @Autowired
    private EmailImpl emailImpl;

    @PostMapping
    // public void EnvoyerEmail() {
    public void EnvoyerEmail(String destinataire, String sujet, String corps, boolean lien) {
        // String recipient = "orpheediouta@gmail.com";
        // String subject = "PIECE D'IDENTITE OBSOLETE";
        // String template = "Hello, ORPHEE DIOUTA!\n\n"
        // + " Vous avez été bloqué pour des raisons de pièce d'indentité obsolète."
        // + "bien vouloir vous rendre dans l'une de nos agence les plus proche"
        // + " pour mise à jour de votre compte.";
        emailImpl.envoyerEmail(destinataire, "[Express Exchange] : " + sujet, corps, false);
    }

    @PostMapping("/verification")
    public void emailValidation(@RequestBody EmailDTO emailDTO) {
        String destinataire = emailDTO.getDestinataire();
            System.out.println("emailDTO brut : " + emailDTO);
    System.out.println("destinataire : " + emailDTO.getDestinataire());
        String subject = "DEVENIR CLIENT Express Exchange";
        String template = "🎉🎉Vous avez initié une procédure de vérification d’identité (KYC) sur notre plateforme.\r\n" + //
                "\r\n" +
                "Pour des raisons de sécurité, veuillez confirmer que vous êtes bien à l’origine de cette demande en cliquant sur le lien ci-dessous :\r\n"
                + "\r\n" +
                "Si vous n’êtes pas à l’origine de cette demande, merci de ne pas cliquer sur le lien et de nous contacter immédiatement.\r\n"
                + "\r\n" +
                "Cordialement,";
        emailImpl.emailVerification(destinataire, "Express Exchange : " + subject, template, true);
    }

}
