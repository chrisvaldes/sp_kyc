package com.sprintpay.kyc.msuaa.service.mapper;

import com.sprintpay.kyc.msuaa.model.Champ;
import com.sprintpay.kyc.msuaa.model.Service;
import com.sprintpay.kyc.msuaa.service.dto.ChampDTO;

import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Component;

import java.util.function.Function;


@Component
public class ChampMapper implements Function<Champ, ChampDTO> {
    @Override
    public ChampDTO apply(Champ champ) {
        if (champ == null) return null;

        ChampDTO champDTO = new ChampDTO();
        BeanUtils.copyProperties(champ, champDTO);
        return champDTO;
    }

    public Champ mapToEntity(ChampDTO champDTO) {
        if (champDTO == null) return null;

        Champ champ = new Champ();
        BeanUtils.copyProperties(champDTO, champ);
        return champ;
    }
}
