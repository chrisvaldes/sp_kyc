package com.sprintpay.kyc.msconfig.service.mapper;

import com.sprintpay.kyc.msconfig.model.NatureClient;
import com.sprintpay.kyc.msconfig.model.Profil;
import com.sprintpay.kyc.msconfig.service.dto.NatureClientDTO;
import com.sprintpay.kyc.msconfig.service.dto.ProfilDTO;

import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Component;

import java.util.function.Function;

@Component
public class ProfilMapper implements Function<Profil, ProfilDTO> {

    @Override
    public ProfilDTO apply(Profil profil) {
        ProfilDTO dto = new ProfilDTO();
        BeanUtils.copyProperties(profil, dto);  // Entité → DTO
        return dto;
    }

    public Profil mapToEntity(ProfilDTO dto) {
        Profil profil = new Profil();
        BeanUtils.copyProperties(dto, profil);  // DTO → Entité
        return profil;
    }
}



