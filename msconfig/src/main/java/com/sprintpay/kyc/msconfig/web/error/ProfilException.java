package com.sprintpay.kyc.msconfig.web.error;

public class ProfilException extends RuntimeException {
    public ProfilException(Long id) {
        super("Le profil avec l'id " + id + " n'existe pas.");
    }
}

