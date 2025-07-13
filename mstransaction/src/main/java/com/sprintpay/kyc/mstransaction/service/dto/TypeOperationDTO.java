package com.sprintpay.kyc.mstransaction.service.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@Getter
@Setter 
@NoArgsConstructor
public class TypeOperationDTO {
   private Long id;
    private String nom;
    private Long code;
    private ServiceDTO service;
    private boolean limitableByConformity;
}