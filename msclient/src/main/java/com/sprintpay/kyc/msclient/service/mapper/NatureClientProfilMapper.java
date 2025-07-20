package com.sprintpay.kyc.msclient.service.mapper;

import com.sprintpay.kyc.msclient.model.Client;
import com.sprintpay.kyc.msclient.model.NatureClientProfil;
import com.sprintpay.kyc.msclient.service.dto.ClientDTO;
import com.sprintpay.kyc.msclient.service.dto.NatureClientProfilDTO;


import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Component;

import java.util.function.Function;

@Component
public class NatureClientProfilMapper implements Function<NatureClientProfil, NatureClientProfilDTO> {

    @Override
    public NatureClientProfilDTO apply(NatureClientProfil natureClientProfil) {
        NatureClientProfilDTO natureClientProfilDTO = new NatureClientProfilDTO();
        BeanUtils.copyProperties(natureClientProfil, natureClientProfilDTO);  // Copier les propriétés de l'entité NatureClientProfil vers le DTO
        return natureClientProfilDTO;
    }

    public NatureClientProfil mapToEntity(NatureClientProfilDTO natureClientProfilDTO) {
        NatureClientProfil natureClientProfil = new NatureClientProfil();
        BeanUtils.copyProperties(natureClientProfilDTO, natureClientProfil);  // Copier les propriétés du DTO vers l'entité NatureClientProfil
        return natureClientProfil;
    }
}


