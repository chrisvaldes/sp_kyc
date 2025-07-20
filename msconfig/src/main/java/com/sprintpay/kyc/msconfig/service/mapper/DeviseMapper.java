package com.sprintpay.kyc.msconfig.service.mapper;

import com.sprintpay.kyc.msconfig.model.Devise;
import com.sprintpay.kyc.msconfig.model.Pays;
import com.sprintpay.kyc.msconfig.service.dto.DeviseDTO;

import java.util.function.Function;

import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Component;

    @Component
    public class DeviseMapper implements Function<Devise, DeviseDTO> {

        @Override
        public DeviseDTO apply(Devise devise) {
            DeviseDTO deviseDTO = new DeviseDTO();
            BeanUtils.copyProperties(devise, deviseDTO);
            return deviseDTO;
        }

        public Devise mapToEntity(DeviseDTO deviseDTO) {
            Devise devise = new Devise();
            BeanUtils.copyProperties(deviseDTO, devise);
            return devise;
        }
    }

