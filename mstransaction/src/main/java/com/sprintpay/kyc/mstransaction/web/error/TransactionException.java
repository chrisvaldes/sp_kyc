package com.sprintpay.kyc.mstransaction.web.error;
import static org.springframework.data.jpa.domain.AbstractPersistable_.id;

public class TransactionException extends RuntimeException {

    public TransactionException(){
        super ("La transaction avec l'id " + id + " n'existe pas.");
    }
    
}
