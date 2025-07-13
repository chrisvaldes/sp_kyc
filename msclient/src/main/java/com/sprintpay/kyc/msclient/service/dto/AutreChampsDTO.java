package com.sprintpay.kyc.msclient.service.dto;

import com.sprintpay.kyc.msclient.model.Client;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AutreChampsDTO {
    private long id;
    private String nom;
    private String valeur;
    private Client client;
}
