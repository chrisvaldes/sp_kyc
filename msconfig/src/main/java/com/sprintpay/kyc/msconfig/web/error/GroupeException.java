package com.sprintpay.kyc.msconfig.web.error;

public class GroupeException  extends RuntimeException {
    public GroupeException(Long id) {
        super("Le groupe avec l'id " + id + " n'existe pas.");
    }
}
