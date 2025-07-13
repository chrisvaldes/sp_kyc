package com.sprintpay.kyc.msconfig.web.error;

public class ProfilConfigException extends RuntimeException {
    public ProfilConfigException(Long id) {
        super("Le profilConfig avec l'id " + id + " n'existe pas.");
    }
}
