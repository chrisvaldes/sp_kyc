package com.sprintpay.kyc.msconfig.service.dto;

import com.sprintpay.kyc.msconfig.model.Enumeration.Duree;
import com.sprintpay.kyc.msconfig.model.Groupe;
import com.sprintpay.kyc.msconfig.model.NatureClient;
import com.sprintpay.kyc.msconfig.model.Profil;
import com.sprintpay.kyc.msconfig.pojo.TypeOperation;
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
public class ProfilConfigDTO {

    private long id;
    private long nbrMaxOperation;
    private long montantMaxCumule;
    private long montantMaxParOperation;
    private long typeOperationId;
    private long serviceId;

    private Duree duree;

    private Groupe groupe;

    private Profil profil;

    private NatureClient natureClient;

}
