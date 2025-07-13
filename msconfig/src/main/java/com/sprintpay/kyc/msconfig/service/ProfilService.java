package com.sprintpay.kyc.msconfig.service;

import com.sprintpay.kyc.msconfig.service.dto.NatureClientDTO;
import com.sprintpay.kyc.msconfig.service.dto.ProfilDTO;

import java.util.List;

public interface ProfilService {
    ProfilDTO creerProfil(ProfilDTO profilDTO);
    void supprimerProfil(Long id);
    List<ProfilDTO> listerProfil();
    ProfilDTO modifierProfil(Long id, ProfilDTO ProfilDTO);
    ProfilDTO afficherProfil(Long id);
}
