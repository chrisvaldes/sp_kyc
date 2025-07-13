package com.sprintpay.kyc.msconfig.service;

import com.sprintpay.kyc.msconfig.service.dto.PaysDTO;

import java.util.List;

public interface PaysService {
    PaysDTO creerPays(PaysDTO paysDTO);
    void supprimerPays(long id);
    List<PaysDTO> listerPays();
    PaysDTO modifierPays(Long id, PaysDTO paysDTO);
    PaysDTO afficherPays(long id);
}
