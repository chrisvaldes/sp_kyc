package com.sprintpay.kyc.msuaa.service.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ValeurChampDTO {
    private Integer id;
    private String name;
    private String valeur;
    private ChampDTO champ; // Objet complet Champ
    private long idClient;

}
