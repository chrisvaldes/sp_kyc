package com.sprintpay.kyc.msuaa.service;

import com.sprintpay.kyc.msuaa.service.dto.ApplicationDTO;

import java.util.List;

public interface ApplicationService {
    ApplicationDTO creer(ApplicationDTO dto);
    ApplicationDTO recupererApplicationParId(Long id);
    List<ApplicationDTO> listerApplication();
    ApplicationDTO modifierApplication(Long id, ApplicationDTO dto);
    void supprimer(Long id);
}
