package com.sprintpay.kyc.msconfig.service;

import com.sprintpay.kyc.msconfig.service.dto.NatureClientDTO;

import java.util.List;

public interface NatureClientService {
    NatureClientDTO creerNatureClient(NatureClientDTO natureClientDTO);
    void supprimerNatureClient(Long id);
    List<NatureClientDTO> listerNatureClients();
    NatureClientDTO modifierNatureClient(Long id, NatureClientDTO natureClientDTO);
    NatureClientDTO afficherNatureClient(Long id);

}


