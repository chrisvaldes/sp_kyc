package com.sprintpay.kyc.mstransaction.exceptions;

 
public class TransactionException extends RuntimeException {



    public TransactionException(String message) {
        super(message);
    }

    public TransactionException(String message, Throwable cause) {
        super(message, cause);
    }

    public TransactionException(Throwable cause) {
        super(cause);
    }

    public TransactionException() {
        super("Une erreur est survenue lors du traitement de la transaction.");
    }
}
