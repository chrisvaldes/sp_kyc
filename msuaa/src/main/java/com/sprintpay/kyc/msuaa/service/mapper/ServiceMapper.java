package com.sprintpay.kyc.msuaa.service.mapper;

import com.sprintpay.kyc.msuaa.model.Application;
import com.sprintpay.kyc.msuaa.model.Service;
import com.sprintpay.kyc.msuaa.service.dto.ApplicationDTO;
import com.sprintpay.kyc.msuaa.service.dto.ServiceDTO;

import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Component;

import java.util.function.Function;

@Component
public class ServiceMapper implements Function<Service, ServiceDTO> {

    @Override
    public ServiceDTO apply(Service service) {
        if (service == null) return null;

        ServiceDTO dto = new ServiceDTO();
        BeanUtils.copyProperties(service, dto);

        // Conversion manuelle de Integer → long
        dto.setId(service.getId() != null ? service.getId().longValue() : 0L);

        return dto;
    }

    public Service mapToEntity(ServiceDTO dto) {
        if (dto == null) return null;

        Service service = new Service();
        BeanUtils.copyProperties(dto, service);

        // Conversion manuelle de long → Integer
        service.setId(Math.toIntExact(dto.getId()));

        return service;
    }
}