package com.sprintpay.kyc.msclient.service;

import com.sprintpay.kyc.msclient.service.dto.NatureClientProfilDTO;

import java.util.List;

public interface NatureClientProfilService {
    NatureClientProfilDTO creerNatureClientProfil(NatureClientProfilDTO natureClientProfilDTO);
    void supprimerNatureClientProfil(long id);
    List<NatureClientProfilDTO> listerNatureClientProfil();
    NatureClientProfilDTO afficherNatureClientProfil(Long id);


}
