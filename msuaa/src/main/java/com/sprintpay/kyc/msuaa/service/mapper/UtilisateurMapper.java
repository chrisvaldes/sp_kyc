package com.sprintpay.kyc.msuaa.service.mapper;

import com.sprintpay.kyc.msuaa.model.Utilisateur;
import com.sprintpay.kyc.msuaa.service.dto.UtilisateurDTO;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Component;

import java.util.function.Function;


@Component
public class UtilisateurMapper implements Function<Utilisateur, UtilisateurDTO> {

    @Override
    public  UtilisateurDTO apply(Utilisateur utilisateur) {
        if (utilisateur == null) return null;

        UtilisateurDTO dto = new UtilisateurDTO();
        BeanUtils.copyProperties(utilisateur, dto);

        // Conversion manuelle de types incompatibles
        dto.setId(utilisateur.getId() != null ? utilisateur.getId().longValue() : null);
        dto.setIsActive(utilisateur.getIsActive() != null ? utilisateur.getIsActive().toString() : null);

        return dto;
    }

    public  Utilisateur mapToEntity(UtilisateurDTO dto) {
        if (dto == null) return null;

        Utilisateur utilisateur = new Utilisateur();
        BeanUtils.copyProperties(dto, utilisateur);

        // Conversion manuelle inverse
        utilisateur.setId(dto.getId() != null ? dto.getId().intValue() : null);
        utilisateur.setIsActive(dto.getIsActive() != null ? Boolean.valueOf(dto.getIsActive()) : null);

        return utilisateur;
    }
}
