package com.sprintpay.kyc.mstransaction.service.dto; 

import com.sprintpay.kyc.mstransaction.model.Enumeration.Duree;

import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class ProfilConfigDTO {

    private long id;
    private long nbrMaxOperation;
    private long montantMaxCumule;
    private long montantMaxParOperation;
    private Duree duree;
    private long typeOperationId;
    // private 

    private GroupeDTO groupe;

    private ProfilDTO profil;

    private NatureClientDTO natureClient;


}
