package com.sprintpay.kyc.mstransaction.service;

import java.util.List;

import com.sprintpay.kyc.mstransaction.service.dto.AlerteDTO;
 
public interface AlerteService {
    
        // Créer une transaction à partir d'un DTO
    AlerteDTO creerAlerte(AlerteDTO alerteDTO);

    // Retourne la liste de toutes les transactions
    List<AlerteDTO> listeAlertes();

}
