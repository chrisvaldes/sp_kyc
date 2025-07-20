package com.sprintpay.kyc.msclient.web.error;

public class AutreChampsException extends RuntimeException {
    public AutreChampsException(String message) {
        super("AutreChamps introuvable " + "id");
    }
}
