package com.sprintpay.kyc.mstransaction.service;

import java.util.List;
 
import com.sprintpay.kyc.mstransaction.service.dto.TypeOperationDTO;

public interface TypeOperationService {
     // Créer un type d'operation à partir d'un DTO
    TypeOperationDTO creer(TypeOperationDTO typeOperationDTO);

    // Retourne la liste de toutes les types d'opération
    List<TypeOperationDTO> liste();

    // Détail d'un type d'operation
    TypeOperationDTO detail(Long id);

    // suppression d'un type d'opération
    TypeOperationDTO supprimer(Long id);

    TypeOperationDTO update(Long id, TypeOperationDTO dto);
}
