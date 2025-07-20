package com.sprintpay.kyc.msuaa.service;

import com.sprintpay.kyc.msuaa.service.dto.UtilisateurDTO;

import java.util.List;

public interface UtilisateurService {
    //List<UtilisateurDTO> listerUtilisateur();
    UtilisateurDTO modifierUtilisateur(Long id, UtilisateurDTO dto);
    public void desactiverUtilisateur(Integer id) ;


    }
