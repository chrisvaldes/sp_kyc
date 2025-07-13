package com.sprintpay.kyc.msclient.service.dto;

public class EmailDTO {
    private String destinataire;

    // Getters and setters
    public String getDestinataire() {
        return destinataire;
    }

    public void setDestinataire(String destinataire) {
        this.destinataire = destinataire;
    }

    @Override
    public String toString() {
        return "EmailDTO{destinataire='" + destinataire + "'}";
    }
}
