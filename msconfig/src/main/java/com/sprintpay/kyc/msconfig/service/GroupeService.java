package com.sprintpay.kyc.msconfig.service;

import com.sprintpay.kyc.msconfig.service.dto.GroupeDTO;

import java.util.List;

public interface GroupeService {
    GroupeDTO creerGroupe(GroupeDTO groupeDTO);
    void supprimerGroupe(long id);
    List<GroupeDTO> listerGroupes();
    GroupeDTO modifierGroupe(Long id, GroupeDTO groupeDTO);
    GroupeDTO afficherGroupe(long id);
}
