package com.sprintpay.kyc.msuaa.service.mapper;

import com.sprintpay.kyc.msuaa.model.Application;
import com.sprintpay.kyc.msuaa.service.dto.ApplicationDTO;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Component;

import java.util.function.Function;

@Component
public class ApplicationMapper implements Function<Application, ApplicationDTO> {

    @Override
    public ApplicationDTO apply(Application application) {
        if (application == null) return null;

        ApplicationDTO dto = new ApplicationDTO();
        BeanUtils.copyProperties(application, dto);

        // Conversion manuelle : Integer → Long (null safe)
        if (application.getId() != null) {
            dto.setId(application.getId().longValue());
        }

        return dto;
    }

    public Application mapToEntity(ApplicationDTO dto) {
        if (dto == null) return null;

        Application application = new Application();
        BeanUtils.copyProperties(dto, application);

        // Conversion manuelle : Long → Integer (null safe)
        if (dto.getId() != 0L) {
            application.setId(Math.toIntExact(dto.getId()));
        }

        return application;
    }
}
