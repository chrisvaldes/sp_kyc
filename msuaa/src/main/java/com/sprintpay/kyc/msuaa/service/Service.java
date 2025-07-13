package com.sprintpay.kyc.msuaa.service;

import com.sprintpay.kyc.msuaa.service.dto.ServiceDTO;

import java.util.List;

public interface Service {
    ServiceDTO creer(ServiceDTO dto);
    ServiceDTO recupererServiceParId(Integer id);
    List<ServiceDTO> listerService();
    ServiceDTO modifierService(Integer id, ServiceDTO dto);
    void supprimerService(Integer id);
}
