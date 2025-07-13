package com.sprintpay.kyc.msclient.web.error;

import com.sprintpay.kyc.msclient.web.rest.NatureClientProfilController;

public class NatureClientProfilException extends RuntimeException {
    public NatureClientProfilException(Long id) {
        super("La NatureClientProfil avec l'id " + id + " n'existe pas.");
    }
}
