package com.sprintpay.kyc.msconfig.service.dto;

import com.sprintpay.kyc.msconfig.model.Enumeration.Duree;
import com.sprintpay.kyc.msconfig.model.Groupe;
import com.sprintpay.kyc.msconfig.model.NatureClient;
import com.sprintpay.kyc.msconfig.model.Profil;
import com.sprintpay.kyc.msconfig.pojo.Service;
import com.sprintpay.kyc.msconfig.pojo.TypeOperation;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProfilConfigResponseDTO {
    private long id;
    private long nbrMaxOperation;
    private long montantMaxCumule;
    private long montantMaxParOperation;

    private Service service;

    private Duree duree;

    private Groupe groupe;

    private Profil profil;

    private NatureClient natureClient;

    private TypeOperation typeOperation;
}
