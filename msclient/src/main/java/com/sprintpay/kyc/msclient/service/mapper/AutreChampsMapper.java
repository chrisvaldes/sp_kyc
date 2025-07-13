package com.sprintpay.kyc.msclient.service.mapper;

import com.sprintpay.kyc.msclient.model.AutreChamps;
import com.sprintpay.kyc.msclient.model.Client;
import com.sprintpay.kyc.msclient.service.dto.AutreChampsDTO;


import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Component;

import java.util.function.Function;

@Component
public class AutreChampsMapper implements Function<AutreChamps, AutreChampsDTO> {

    @Override
    public AutreChampsDTO apply(AutreChamps autreChamps) {
        AutreChampsDTO autreChampsDTO = new AutreChampsDTO();
        BeanUtils.copyProperties(autreChamps, autreChampsDTO);  // Copier les propriétés de l'entité AutreChamps vers le DTO
        return autreChampsDTO;
    }

    public AutreChamps mapToEntity(AutreChampsDTO autreChampsDTO) {
        AutreChamps autreChamps = new AutreChamps();
        BeanUtils.copyProperties(autreChampsDTO, autreChamps);  // Copier les propriétés du DTO vers l'entité AutreChamps
        return autreChamps;
    }
}

