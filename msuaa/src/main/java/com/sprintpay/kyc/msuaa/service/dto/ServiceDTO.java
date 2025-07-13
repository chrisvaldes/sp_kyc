package com.sprintpay.kyc.msuaa.service.dto;

import com.sprintpay.kyc.msuaa.model.Application;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Getter
@Setter
@ToString
public class ServiceDTO {
    private Long id;
    private String nom;
    private String jeton;
    private Application application;

}
