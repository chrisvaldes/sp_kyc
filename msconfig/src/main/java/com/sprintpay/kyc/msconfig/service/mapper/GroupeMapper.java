package com.sprintpay.kyc.msconfig.service.mapper;

import com.sprintpay.kyc.msconfig.model.Devise;
import com.sprintpay.kyc.msconfig.model.Groupe;
import com.sprintpay.kyc.msconfig.service.dto.DeviseDTO;
import com.sprintpay.kyc.msconfig.service.dto.GroupeDTO;

import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Component;

import java.util.function.Function;

@Component
public class GroupeMapper implements Function<Groupe, GroupeDTO> {

    @Override
    public GroupeDTO apply(Groupe groupe) {
        GroupeDTO groupeDTO = new GroupeDTO();
        BeanUtils.copyProperties(groupe, groupeDTO);  // Copier les propriétés de l'entité vers le DTO
        return groupeDTO;
    }

    public Groupe mapToEntity(GroupeDTO groupeDTO) {
        Groupe groupe = new Groupe();
        BeanUtils.copyProperties(groupeDTO, groupe);  // Copier les propriétés du DTO vers l'entité
        return groupe;
    }
}

