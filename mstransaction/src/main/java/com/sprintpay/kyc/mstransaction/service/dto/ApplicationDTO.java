package com.sprintpay.kyc.mstransaction.service.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@AllArgsConstructor 
@Getter
@Setter
public class ApplicationDTO {
    
    private Long id;
    private String nom;
    private String clePrivee;
    private String publicKey;

    public ApplicationDTO() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }

    public String getClePrivee() { return clePrivee; }
    public void setClePrivee(String clePrivee) { this.clePrivee = clePrivee; }

    public String getPublicKey() { return publicKey; }
    public void setPublicKey(String publicKey) { this.publicKey = publicKey; }
}