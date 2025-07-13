package com.sprintpay.kyc.msuaa.service.dto;

import com.sprintpay.kyc.msuaa.model.Service;
import com.sprintpay.kyc.msuaa.model.enumeration.TypeChamp;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

import java.util.List;

@Getter
@Setter
@ToString
public class ChampDTO {

    private Long id;

    private String nom;
    private String description;
    private TypeChamp type; // doit correspondre à l'enum TypeChamp
    private Service serviceId;
    private List<String> valeurs; // enum ou valeurs
}
