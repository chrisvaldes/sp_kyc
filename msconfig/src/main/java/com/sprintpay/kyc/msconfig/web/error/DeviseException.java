package com.sprintpay.kyc.msconfig.web.error;

import static org.springframework.data.jpa.domain.AbstractPersistable_.id;

public class DeviseException extends RuntimeException {
    public DeviseException() {
        super("La devise avec l'id " + id + " n'existe pas.");
    }

}
