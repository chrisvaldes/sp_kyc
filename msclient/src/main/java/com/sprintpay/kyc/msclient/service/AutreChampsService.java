package com.sprintpay.kyc.msclient.service;

import com.sprintpay.kyc.msclient.service.dto.AutreChampsDTO;
import org.springframework.stereotype.Service;

import java.util.List;

public interface AutreChampsService {
    AutreChampsDTO creerautreChamps(AutreChampsDTO dto);
    void supprimerautreChamps(Long id);
    List<AutreChampsDTO> listerautreChamps();
    AutreChampsDTO modifierautreChamps(Long id, AutreChampsDTO dto);
    AutreChampsDTO afficherautreChamps(Long id);
}
