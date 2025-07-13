package com.sprintpay.kyc.msconfig.web.error;


public class NatureClientException extends RuntimeException {
    public NatureClientException(Long id) {
        super("La nature client avec l'id " + id + " n'existe pas.");
    }
}

