package com.sprintpay.kyc.msconfig.web.error;

public class PaysException extends RuntimeException {
    public PaysException(Long id) {
        super("Le pays avec l'ID " + id + " n'a pas été trouvé.");
    }
}
