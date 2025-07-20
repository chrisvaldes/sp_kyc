package com.sprintpay.kyc.msclient.web.error;

public class ClientException  extends RuntimeException {
    public ClientException(String message) {
        super(message);
    }
}