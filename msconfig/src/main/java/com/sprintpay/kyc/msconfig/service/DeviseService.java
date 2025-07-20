package com.sprintpay.kyc.msconfig.service;

import com.sprintpay.kyc.msconfig.service.dto.DeviseDTO;

import java.util.List;

public interface DeviseService {
    DeviseDTO creerDevise(DeviseDTO deviseDTO);
    void supprimerDevise(long id);
    List<DeviseDTO> listerDevises();
    DeviseDTO modifierDevise(Long id, DeviseDTO deviseDTO);
    DeviseDTO afficherDevise(Long id);

}

