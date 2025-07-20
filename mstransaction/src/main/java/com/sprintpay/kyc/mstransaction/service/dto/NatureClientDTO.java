package com.sprintpay.kyc.mstransaction.service.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class NatureClientDTO {

    private long id;
    private String nom;
    private long serviceId;

}
