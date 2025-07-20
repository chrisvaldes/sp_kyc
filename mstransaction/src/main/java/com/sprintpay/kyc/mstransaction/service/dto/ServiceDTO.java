package com.sprintpay.kyc.mstransaction.service.dto;

 
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter 
public class ServiceDTO {
    private Long id;
    private String nom;
    private String jeton;
    private ApplicationDTO application;
}

