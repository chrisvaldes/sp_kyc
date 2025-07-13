package com.sprintpay.kyc.msconfig.service.mapper;

import com.sprintpay.kyc.msconfig.model.Groupe;
import com.sprintpay.kyc.msconfig.model.NatureClient;
import com.sprintpay.kyc.msconfig.service.dto.GroupeDTO;
import com.sprintpay.kyc.msconfig.service.dto.NatureClientDTO;

import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Component;

import java.util.function.Function;

@Component
public class NatureClientMapper implements Function<NatureClient, NatureClientDTO> {

    @Override
    public NatureClientDTO apply(NatureClient entity) {
        NatureClientDTO dto = new NatureClientDTO();
        BeanUtils.copyProperties(entity, dto);
        return dto;
    }

    public NatureClient mapToEntity(NatureClientDTO dto) {
        NatureClient entity = new NatureClient();
        BeanUtils.copyProperties(dto, entity);
        return entity;
    }
}

