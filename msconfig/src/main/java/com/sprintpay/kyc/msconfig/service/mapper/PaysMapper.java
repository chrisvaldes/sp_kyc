package com.sprintpay.kyc.msconfig.service.mapper;

import com.sprintpay.kyc.msconfig.model.Devise;
import com.sprintpay.kyc.msconfig.model.Groupe;
import com.sprintpay.kyc.msconfig.model.Pays;
import com.sprintpay.kyc.msconfig.service.dto.PaysDTO;

import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Component;

import java.util.function.Function;


@Component
public class PaysMapper implements Function<Pays, PaysDTO> {

    @Override
    public PaysDTO apply(Pays pays) {
        PaysDTO paysDTO = new PaysDTO();
        BeanUtils.copyProperties(pays, paysDTO); // Entité → DTO
        return paysDTO;
    }

    public Pays mapToEntity(PaysDTO paysDTO) {
        Pays pays = new Pays();
        BeanUtils.copyProperties(paysDTO, pays); // DTO → Entité
        return pays;
    }
}


