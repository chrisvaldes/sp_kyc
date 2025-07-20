package com.sprintpay.kyc.msconfig.service;

import com.sprintpay.kyc.msconfig.service.dto.ProfilConfigDTO;
import com.sprintpay.kyc.msconfig.service.dto.ProfilConfigResponseDTO;

import java.util.List;

public interface ProfilConfigService {
    ProfilConfigDTO creerProfilConfig(ProfilConfigDTO profilConfigDTO);
    void supprimerProfilConfig(Long id);
    List<ProfilConfigResponseDTO> listerProfilConfigs();
    ProfilConfigDTO modifierProfilConfig(Long id, ProfilConfigDTO profilConfigDTO);
    ProfilConfigDTO afficherProfilConfig(Long id);

}
