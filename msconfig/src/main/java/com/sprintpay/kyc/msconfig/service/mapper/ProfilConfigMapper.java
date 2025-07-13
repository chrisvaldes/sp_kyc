package com.sprintpay.kyc.msconfig.service.mapper;

import com.sprintpay.kyc.msconfig.model.ProfilConfig;
import com.sprintpay.kyc.msconfig.service.dto.ProfilConfigDTO;

import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Component;

import java.util.function.Function;

@Component
public class ProfilConfigMapper implements Function<ProfilConfig, ProfilConfigDTO> {

    @Override
    public ProfilConfigDTO apply(ProfilConfig profilConfig) {
        ProfilConfigDTO dto = new ProfilConfigDTO();
        BeanUtils.copyProperties(profilConfig, dto);  // Entité → DTO
        return dto;
    }

    public ProfilConfig mapToEntity(ProfilConfigDTO dto) {
        ProfilConfig profilConfig = new ProfilConfig();
        BeanUtils.copyProperties(dto, profilConfig);  // DTO → Entité
        return profilConfig;
    }
}


