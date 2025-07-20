package com.sprintpay.kyc.msclient.service;

public interface EmailService {

    void envoyerEmail(String destinataire, String sujet, String corps, boolean lien);
    void emailVerification(String destinataire, String sujet, String corps, boolean lien);

}
